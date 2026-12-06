import { DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, Observable, Subscription, catchError, defer, repeat, tap, timer } from 'rxjs';
import { errorDetail } from '../../util/errors';

/** A running poll: `now()` requests at once and restarts the period; `stop()` ends it. */
export interface PollHandle {
  now(): void;
  stop(): void;
}

/**
 * Base class for components that perform async operations and need to show
 * loading / error / success state. Reduces the same signal boilerplate
 * across billing, security, and registration components.
 *
 * Subclasses use `run(obs, onSuccess, fallbackError)` to wire an Observable
 * into the shared state automatically.
 */
export abstract class BaseAsync {
  private readonly destroyRef = inject(DestroyRef);
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  /** Clear any prior messages. */
  protected clearMessages(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  /** Set errorMessage from any sail error shape (SailApiError / HttpErrorResponse / Error). */
  protected setError(err: unknown, fallback: string): void {
    this.errorMessage.set(errorDetail(err, fallback));
    this.loading.set(false);
  }

  /**
   * Subscribe to an Observable with shared loading/error semantics.
   * Clears messages, sets loading, invokes onSuccess on next, and routes
   * errors through setError with the given fallback message. Pass `onError`
   * when the component must also react to failures (e.g. emit an output).
   * The subscription is torn down with the component.
   */
  protected run<T>(
    obs: Observable<T>,
    onSuccess: (value: T) => void,
    fallbackError = 'Operation failed. Please try again.',
    onError?: (err: unknown) => void,
  ): void {
    this.clearMessages();
    this.loading.set(true);
    obs.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (value) => {
        this.loading.set(false);
        onSuccess(value);
      },
      error: (err) => {
        this.setError(err, fallbackError);
        onError?.(err);
      },
    });
  }

  /**
   * Request `source` now and again `periodS()` seconds after each answer or failure, until
   * `while()` is false before the next request, the period is not positive, or the component is destroyed.
   * The period comes from backend metadata; a failure sets errorMessage and the next answer clears it.
   * Call `now()` on the returned handle after an input change or action instead of starting a second poll.
   */
  protected poll<T>(
    source: () => Observable<T>,
    periodS: () => number,
    onValue: (value: T) => void,
    options: { while?: () => boolean; fallbackError?: string } = {},
  ): PollHandle {
    let sub = Subscription.EMPTY;
    const now = () => { sub.unsubscribe(); sub = defer(source).pipe(
      tap({ next: (value) => { this.errorMessage.set(''); onValue(value); } }),
      catchError((err) => { this.errorMessage.set(errorDetail(err, options.fallbackError ?? 'Refresh failed.')); return EMPTY; }),
      repeat({ delay: () => {
        if (options.while && !options.while()) return EMPTY;
        const period = periodS();
        if (period > 0 && Number.isFinite(period)) return timer(period * 1000);
        this.errorMessage.set('The refresh period is not configured.');
        return EMPTY;
      } }),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe(); };
    now();
    return { now, stop: () => sub.unsubscribe() };
  }
}
