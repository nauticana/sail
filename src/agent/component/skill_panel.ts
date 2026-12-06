import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { BaseAsync } from '../../component/abstract/base_async';
import { CaptionPipe } from '../../service/caption_pipe';
import { AgentRelease, SkillDiff, SkillLoadCount, SkillVersion } from '../model/agent_studio';
import { AgentStudioService } from '../service/agent_studio.service';

/**
 * Scout's `skills` Studio feature for one agent type: the skills it offers, marked where
 * `[release]` binds another version; a skill's versions newest first with procedure, hashed
 * files, registration time and origin; the diff of two versions; and how many of the release's
 * runs loaded the skill since it was published. Selector: <sail-skill-panel>.
 */
@Component({
  selector: 'sail-skill-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, MatButtonModule, MatFormFieldModule, MatSelectModule, CaptionPipe],
  templateUrl: './skill_panel.html',
})
export class SkillPanelComponent extends BaseAsync {
  private readonly studio = inject(AgentStudioService);

  readonly agentType = input.required<string>();
  /** With `[release]`, counts the release's runs that loaded the open skill. */
  readonly agentName = input('');
  readonly release = input<AgentRelease>();

  readonly skills = signal<SkillVersion[]>([]);
  readonly versions = signal<SkillVersion[]>([]);
  readonly selected = signal('');
  readonly version = computed(() => this.versions().find((v) => v.version === this.selected()));
  readonly from = signal('');
  readonly to = signal('');
  readonly diff = signal<SkillDiff | null>(null);
  readonly loads = signal<SkillLoadCount | null>(null);
  private readonly bound = computed(() => new Map(this.release()?.skills?.map((s) => [s.skill_id, s.version])));

  constructor() {
    super();
    effect(() => {
      this.agentType();
      untracked(() => this.load());
    });
  }

  /** Reads the type's skills again and closes the open skill. */
  load(): void {
    this.versions.set([]);
    this.run(this.studio.typeSkills(this.agentType()), (skills) => this.skills.set(skills), 'Could not load the skills.');
  }

  /** The version `[release]` binds when it is not the one the type offers now. */
  boundVersion(skill: SkillVersion): string {
    const version = this.bound().get(skill.skill_id);
    return version && version !== skill.version ? version : '';
  }

  open(skillId: string): void {
    this.diff.set(null);
    this.loads.set(null);
    this.run(this.studio.skillVersions(skillId), (versions) => {
      this.versions.set(versions);
      this.selected.set(versions[0]?.version ?? '');
      this.to.set(versions[0]?.version ?? '');
      this.from.set(versions[1]?.version ?? '');
      this.countLoads(skillId);
    }, 'Could not load the skill versions.');
  }

  private countLoads(skillId: string): void {
    const release = this.release();
    if (!release || !this.agentName() || !this.bound().has(skillId)) return;
    this.run(this.studio.skillLoads(this.agentName(), release.version, skillId, release.published_at, new Date().toISOString()),
      (count) => this.loads.set(count), 'Could not count the skill loads.');
  }

  compare(): void {
    this.run(this.studio.skillDiff(this.versions()[0].skill_id, this.from(), this.to()), (d) => this.diff.set(d),
      'Could not compare the versions.');
  }
}
