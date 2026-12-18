export type SuccessResult<T> = {
    readonly ok: true;
    readonly value: T;
}

export type ErrorResult<E> = {
    readonly ok: false;
    readonly error: E;
}

export type Result<T, E> = SuccessResult<T> | ErrorResult<E>;