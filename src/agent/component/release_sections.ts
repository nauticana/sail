import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CaptionPipe } from '../../service/caption_pipe';
import { AgentReleaseSection, SkillReference, ToolReference } from '../model/agent_studio';

interface ReleaseLanguageGroup {
  language_code: string;
  sections: AgentReleaseSection[];
}

/**
 * Frozen prompt sections of one release, each beside the layer that decided it, then the tool
 * and skill versions it binds. Read-only:
 * provenance never changes after publication. Selector: <sail-release-sections>.
 */
@Component({
  selector: 'sail-release-sections',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, CaptionPipe],
  templateUrl: './release_sections.html',
})
export class ReleaseSectionsComponent {
  readonly sections = input.required<AgentReleaseSection[]>();
  /** The versions the release binds (`AgentRelease.tools`, `.skills`). */
  readonly tools = input<ToolReference[]>([]);
  readonly skills = input<SkillReference[]>([]);

  protected readonly languages = computed<ReleaseLanguageGroup[]>(() => {
    const groups = new Map<string, AgentReleaseSection[]>();
    for (const section of this.sections()) {
      const group = groups.get(section.language_code);
      if (group) group.push(section);
      else groups.set(section.language_code, [section]);
    }
    return [...groups].map(([language_code, sections]) => ({ language_code, sections }));
  });
}
