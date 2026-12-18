/** Represents the outcome of an operation that succeeded */
export type SuccessResult<T> = {
    /** Marks the operation as successful */
    readonly ok: true;
    /** The value the operation produced */
    readonly value: T;
}

/** Represents the outcome of an operation that failed */
export type ErrorResult<E> = {
    /** Marks the operation as failed */
    readonly ok: false;
    /** The reason the operation failed */
    readonly error: E;
}

/** Represents the outcome of an operation that can fail */
export type Result<T, E> = SuccessResult<T> | ErrorResult<E>;