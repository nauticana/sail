import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, ViewEncapsulation, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { BaseAsync } from '../abstract/base_async';
import { ChangedValue, TableChangeLog } from '../../model/change_log';
import { LabelOption, LabelService } from '../../service/label.service';
import { BackendService } from '../../service/rest_service';
import { toSafeInteger } from '../../util/integer';

const ACTIONS = 'change_action';

/** keel's `table_change_log`, newest first, filtered by equality and expanded to the columns each change touched. */
@Component({
  selector: 'sail-audit-log',
  templateUrl: './audit_log.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [DatePipe, MatButtonModule, MatFormFieldModule, MatInputModule, MatPaginatorModule, MatSelectModule, ReactiveFormsModule],
})
export class AuditLogComponent extends BaseAsync implements OnInit {
  private readonly backend = inject(BackendService);
  private readonly labels = inject(LabelService);

  readonly pageSize = input(25);
  /** Offers the partner filter, for global roles that read every partner's changes. */
  readonly showPartner = input(false);

  readonly filter = inject(FormBuilder).nonNullable.group({ TableName: '', RecordKey: '', Action: '', CreatedBy: '', PartnerId: '' });
  readonly actions = signal<LabelOption[]>([]);
  readonly rows = signal<TableChangeLog[]>([]);
  readonly total = signal(0);
  readonly pageIndex = signal(0);
  readonly openId = signal<string | null>(null);

  ngOnInit(): void {
    this.labels.loadLabels(ACTIONS).subscribe({ next: () => this.actions.set(this.labels.options(ACTIONS)), error: (e: unknown) => this.setError(e, 'Could not load the actions.') });
    this.search();
  }

  search(): void {
    this.load(0);
  }

  page(event: PageEvent): void {
    this.load(event.pageIndex);
  }

  load(pageIndex: number): void {
    const filter = Object.fromEntries(Object.entries(this.filter.getRawValue()).filter(([, v]) => v.trim() !== '').map(([k, v]) => [k, v.trim()]));
    this.run(this.backend.listPaginated<TableChangeLog>('table_change_log', filter, { limit: this.pageSize(), offset: pageIndex * this.pageSize(), orderBy: 'id desc' }), (page) => {
      this.rows.set(page.items);
      this.total.set(toSafeInteger(page.total));
      this.pageIndex.set(pageIndex);
      this.openId.set(null);
    }, 'Could not load the change log.');
  }

  actionCaption(code: string): string {
    return this.labels.getLabel(ACTIONS, code);
  }

  toggle(row: TableChangeLog): void {
    this.openId.update((id) => (id === row.Id ? null : row.Id));
  }

  /** The columns whose value differs between the before and after images. */
  changes(row: TableChangeLog): ChangedValue[] {
    const before = this.parse(row.OldData), after = this.parse(row.NewData);
    return [...new Set([...Object.keys(before), ...Object.keys(after)])]
      .filter((column) => JSON.stringify(before[column]) !== JSON.stringify(after[column]))
      .map((column) => ({ column, before: this.show(before[column]), after: this.show(after[column]) }));
  }

  private parse(json: string | null): Record<string, unknown> {
    if (!json) return {};
    try {
      const value: unknown = JSON.parse(json);
      return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : { value };
    } catch {
      return { value: json };
    }
  }

  private show(value: unknown): string {
    return value === undefined ? '' : typeof value === 'string' ? value : JSON.stringify(value);
  }
}
