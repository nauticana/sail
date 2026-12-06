import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject, input, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Observable, catchError, of, throwError } from 'rxjs';
import { BaseAsync } from '../../component/abstract/base_async';
import { CaptionPipe } from '../../service/caption_pipe';
import { httpStatus } from '../../util/errors';
import { SkillImport, SkillImportReview, SkillSource } from '../model/agent_studio';
import { AgentStudioService } from '../service/agent_studio.service';

/** A dry-run report and the call that registers what it checked. */
interface CheckedImport {
  report: SkillImport;
  register: () => Observable<SkillImport>;
}

/**
 * Scout's skill sources: each source's last import, a drift check and import of the ones the
 * server reads itself, a package upload checked by a dry run before it registers (`[canImport]`),
 * and, where the product mounts import reviews, the held imports a second person approves or
 * rejects (`[canApprove]`). Selector: <sail-skill-source>.
 */
@Component({
  selector: 'sail-skill-source',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, NgTemplateOutlet, MatButtonModule, MatFormFieldModule, MatInputModule, CaptionPipe],
  templateUrl: './skill_source.html',
})
export class SkillSourceComponent extends BaseAsync implements OnInit {
  private readonly studio = inject(AgentStudioService);

  readonly canImport = input(false);
  readonly canApprove = input(false);
  /** Emits after an import or an approval registered skill versions. */
  readonly imported = output<void>();

  readonly sources = signal<SkillSource[]>([]);
  /** Null where the product mounts no import reviews. */
  readonly reviews = signal<SkillImportReview[] | null>(null);
  readonly review = signal<SkillImportReview | null>(null);
  readonly sourceId = signal('');
  readonly file = signal<File | null>(null);
  readonly checked = signal<CheckedImport | null>(null);

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.run(this.studio.skillSources(), (sources) => this.sources.set(sources), 'Could not load the skill sources.');
    const reviews = this.studio.skillReviews().pipe(
      catchError((err) => httpStatus(err) === 404 ? of(null) : throwError(() => err)));
    this.run(reviews, (held) => this.reviews.set(held), 'Could not load the import reviews.');
  }

  pick(file: File | null): void {
    this.file.set(file);
    this.checked.set(null);
  }

  checkUpload(): void {
    const file = this.file(), sourceId = this.sourceId().trim();
    if (file) this.check((dryRun) => this.studio.importSkills(sourceId, file, dryRun),
      () => this.file() === file && this.sourceId().trim() === sourceId);
  }

  /** The drift of a source the server reads itself. */
  checkSource(sourceId: string): void {
    this.check((dryRun) => this.studio.importSkillSource(sourceId, dryRun));
  }

  /** A dry run first; registering is offered only for what it checked. */
  private check(request: (dryRun: boolean) => Observable<SkillImport>, current = () => true): void {
    this.checked.set(null);
    this.run(request(true), (report) => { if (current()) this.checked.set({ report, register: () => request(false) }); },
      'Could not check the source.');
  }

  register(): void {
    const checked = this.checked();
    if (!checked) return;
    this.run(checked.register(), (result) => {
      this.checked.set(null);
      this.load();
      this.successMessage.set(result.pending
        ? 'The import waits for a second person\'s approval.' : `Registered ${result.registered.length} skill version(s).`);
      if (!result.pending) this.imported.emit();
    }, 'Could not register the skills.');
  }

  openReview(review: SkillImportReview): void {
    this.run(this.studio.skillReview(review.source_id, review.digest), (r) => this.review.set(r), 'Could not load the review.');
  }

  decide(review: SkillImportReview, approve: boolean): void {
    this.run(this.studio.decideSkillImport(review.source_id, review.digest, approve), () => {
      this.review.set(null);
      this.load();
      this.successMessage.set(approve ? 'Import approved and registered.' : 'Import rejected.');
      if (approve) this.imported.emit();
    }, 'Could not decide the import.');
  }
}
