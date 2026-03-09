const httpStatus = require('http-status');
console.log('INTERNAL_SERVER_ERROR:', httpStatus.INTERNAL_SERVER_ERROR);
console.log('keys:', Object.keys(httpStatus).slice(0, 10));
console.log('INTERNAL_SERVER_ERROR (key):', httpStatus[500]);
