import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseRestService } from '../../service/base_rest.service';
import {
  AgentArchiveRequest,
  AgentGuardrailChange,
  AgentGuardrails,
  AgentAuditEvent,
  AgentCreateRequest,
  AgentDraft,
  AgentEnabledState,
  AgentGovernance,
  AgentGovernanceChange,
  AgentPublishRequest,
  AgentRelease,
  AgentReleaseSection,
  AgentRenameRequest,
  AgentResetRequest,
  AgentRestoreRequest,
  AgentSetDefaultRequest,
  AgentSetEnabledRequest,
  AgentSettingChange,
  AgentSettings,
  AgentSummary,
  AgentTestRequest,
  AgentTestResult,
  LiveTurn,
  SafetyEvent,
  SkillDiff,
  SkillImport,
  SkillImportReview,
  SkillLoadCount,
  SkillSource,
  SkillVersion,
  StudioFeature,
  StudioModel,
  TurnHoldResult,
} from '../model/agent_studio';
import { DecisionOutcome, DecisionPage } from '../model/decision';
import { Int64 } from '../../util/integer';

const studioBasePath = '/api/agent-studio/';

/** Client for Scout's core Agent Studio routes, which are fixed and unversioned. */
@Injectable({ providedIn: 'root' })
export class AgentStudioService extends BaseRestService {
  /** The optional Studio APIs the backend mounted; `agents` is the core set. */
  features(): Observable<StudioFeature[]> {
    return this.http.get<StudioFeature[]>(this.studioUrl('features'));
  }

  listAgents(): Observable<AgentSummary[]> {
    return this.http.get<AgentSummary[]>(this.studioUrl('agents'));
  }

  getDraft(agentName: string): Observable<AgentDraft> {
    return this.http.get<AgentDraft>(this.studioUrl('agent'), { params: { agent_name: agentName } });
  }

  /** Every editable layer must be sent back: one missing from `draft` ends its binding. */
  saveDraft(draft: AgentDraft): Observable<AgentDraft> {
    return this.http.post<AgentDraft>(this.studioUrl('draft'), draft);
  }

  create(request: AgentCreateRequest): Observable<AgentSummary> {
    return this.http.post<AgentSummary>(this.studioUrl('create'), request);
  }

  rename(request: AgentRenameRequest): Observable<AgentSummary> {
    return this.http.post<AgentSummary>(this.studioUrl('rename'), request);
  }

  archive(request: AgentArchiveRequest): Observable<AgentSummary> {
    return this.http.post<AgentSummary>(this.studioUrl('archive'), request);
  }

  unarchive(request: AgentArchiveRequest): Observable<AgentSummary> {
    return this.http.post<AgentSummary>(this.studioUrl('unarchive'), request);
  }

  settings(agentName: string): Observable<AgentSettings> {
    return this.http.get<AgentSettings>(this.studioUrl('settings'), { params: { agent_name: agentName } });
  }

  saveSetting(change: AgentSettingChange): Observable<AgentSettings> {
    return this.http.post<AgentSettings>(this.studioUrl('setting'), change);
  }

  setEnabled(request: AgentSetEnabledRequest): Observable<AgentEnabledState> {
    return this.http.post<AgentEnabledState>(this.studioUrl('enabled'), request);
  }

  /** Runs the saved draft, not unsaved form content. */
  testDraft(request: AgentTestRequest): Observable<AgentTestResult> {
    return this.http.post<AgentTestResult>(this.studioUrl('test'), request);
  }

  publish(request: AgentPublishRequest): Observable<AgentRelease> {
    return this.http.post<AgentRelease>(this.studioUrl('publish'), request);
  }

  restore(request: AgentRestoreRequest): Observable<AgentRelease> {
    return this.http.post<AgentRelease>(this.studioUrl('restore'), request);
  }

  reset(request: AgentResetRequest): Observable<AgentDraft> {
    return this.http.post<AgentDraft>(this.studioUrl('reset'), request);
  }

  setDefault(request: AgentSetDefaultRequest): Observable<AgentSummary[]> {
    return this.http.post<AgentSummary[]>(this.studioUrl('set-default'), request);
  }

  history(agentName: string): Observable<AgentRelease[]> {
    return this.http.get<AgentRelease[]>(this.studioUrl('history'), { params: { agent_name: agentName } });
  }

  auditLog(agentName: string): Observable<AgentAuditEvent[]> {
    return this.http.get<AgentAuditEvent[]>(this.studioUrl('audit'), { params: { agent_name: agentName } });
  }

  releaseSections(agentName: string, version: Int64): Observable<AgentReleaseSection[]> {
    return this.http.get<AgentReleaseSection[]>(this.studioUrl('release-sections'), {
      params: { agent_name: agentName, version },
    });
  }

  models(): Observable<StudioModel[]> {
    return this.http.get<StudioModel[]>(this.studioUrl('models'));
  }

  /** Scout's optional `decisions` feature: the tenant's decision records, newest first. */
  decisions(before: Int64 = '', limit = 0, category = '', outcome?: DecisionOutcome): Observable<DecisionPage> {
    const params: Record<string, string> = {};
    if (before) params['before'] = before;
    if (limit) params['limit'] = String(limit);
    if (category) params['category'] = category;
    if (outcome) params['outcome'] = outcome;
    return this.http.get<DecisionPage>(this.studioUrl('decisions'), { params });
  }

  /** Scout's optional `guardrails` feature. */
  guardrails(agentName: string): Observable<AgentGuardrails> {
    return this.http.get<AgentGuardrails>(this.studioUrl('guardrails'), { params: { agent_name: agentName } });
  }

  saveGuardrails(change: AgentGuardrailChange): Observable<AgentGuardrails> {
    return this.http.post<AgentGuardrails>(this.studioUrl('guardrails'), change);
  }

  /** Newest first; pass the last id as `before` for the next page. */
  safetyEvents(agentName: string, before: Int64 = '', limit = 50): Observable<SafetyEvent[]> {
    const params: Record<string, string> = { agent_name: agentName, limit: String(limit) };
    if (before) params['before'] = before;
    return this.http.get<SafetyEvent[]>(this.studioUrl('safety-events'), { params });
  }

  /** Scout's optional `governance` feature. */
  governance(agentName: string): Observable<AgentGovernance> {
    return this.http.get<AgentGovernance>(this.studioUrl('governance'), { params: { agent_name: agentName } });
  }

  saveGovernance(change: AgentGovernanceChange): Observable<AgentGovernance> {
    return this.http.post<AgentGovernance>(this.studioUrl('governance'), change);
  }

  /** Scout's optional `turn_control` feature. */
  turn(agentName: string, requestId: string): Observable<LiveTurn> {
    return this.http.get<LiveTurn>(this.studioUrl('turn'), { params: { agent_name: agentName, request_id: requestId } });
  }

  /** Holds a queued or suspended turn at once and a running one at its next checkpoint; `reason` must not be blank. */
  holdTurn(agentName: string, requestId: string, reason: string): Observable<TurnHoldResult> {
    return this.http.post<TurnHoldResult>(this.studioUrl('turn/hold'), { agent_name: agentName, request_id: requestId, mode: 'checkpoint', reason });
  }

  /** 409 for a stale fence, an open call outcome, or an earlier live turn of the conversation. */
  takeOverTurn(agentName: string, requestId: string, fence: Int64): Observable<LiveTurn> {
    return this.http.post<LiveTurn>(this.studioUrl('turn/takeover'), { agent_name: agentName, request_id: requestId, fence });
  }

  /** Scout's optional `skills` feature: imports a `.zip` package or one `SKILL.md`; a dry run writes nothing. */
  importSkills(sourceId: string, file: File, dryRun: boolean): Observable<SkillImport> {
    const type = file.name.toLowerCase().endsWith('.zip') ? 'application/zip' : 'text/markdown';
    return this.http.post<SkillImport>(this.studioUrl('skills/import'), file, {
      params: { source_id: sourceId, dry_run: String(dryRun) }, headers: { 'Content-Type': type },
    });
  }

  /** A skill's newest hundred versions, newest first. */
  skillVersions(skillId: string): Observable<SkillVersion[]> {
    return this.http.get<SkillVersion[]>(this.studioUrl('skills/versions'), { params: { skill_id: skillId } });
  }

  skillDiff(skillId: string, from: string, to: string): Observable<SkillDiff> {
    return this.http.get<SkillDiff>(this.studioUrl('skills/diff'), { params: { skill_id: skillId, from, to } });
  }

  /** The skill versions an agent type offers. */
  typeSkills(agentType: string): Observable<SkillVersion[]> {
    return this.http.get<SkillVersion[]>(this.studioUrl('skills'), { params: { agent_type: agentType } });
  }

  /** Runs of release `version` settled in `[from, to)` (RFC 3339) and those that loaded the skill. */
  skillLoads(agentName: string, version: Int64, skillId: string, from: string, to: string): Observable<SkillLoadCount> {
    return this.http.get<SkillLoadCount>(this.studioUrl('skills/loads'), {
      params: { agent_name: agentName, version, skill_id: skillId, from, to },
    });
  }

  skillSources(): Observable<SkillSource[]> {
    return this.http.get<SkillSource[]>(this.studioUrl('skills/sources'));
  }

  /** Imports a source the server reads itself; a dry run is its drift check. */
  importSkillSource(sourceId: string, dryRun: boolean): Observable<SkillImport> {
    return this.http.post<SkillImport>(this.studioUrl('skills/sources/import'), { source_id: sourceId, dry_run: dryRun });
  }

  /** Held imports, newest first; 404 where the product mounts no import reviews. */
  skillReviews(): Observable<SkillImportReview[]> {
    return this.http.get<SkillImportReview[]>(this.studioUrl('skills/reviews'));
  }

  skillReview(sourceId: string, digest: string): Observable<SkillImportReview> {
    return this.http.get<SkillImportReview>(this.studioUrl('skills/review'), { params: { source_id: sourceId, digest } });
  }

  /** 403 for the requester; 409 when already decided or the held files no longer match. */
  decideSkillImport(sourceId: string, digest: string, approve: boolean): Observable<SkillImportReview> {
    return this.http.post<SkillImportReview>(this.studioUrl('skills/reviews/decide'), { source_id: sourceId, digest, approve });
  }

  private studioUrl(route: string): string {
    return this.url(studioBasePath + route);
  }
}
