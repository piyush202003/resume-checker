// express don't catch error thrown inside async function by default
// this raps them so any error forwarded to our error middlerware

export const asyncHandler = (fn) => ( req, res, next) =>
    Promise.resolve(fn( req, res, next)).catch(next)