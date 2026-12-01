const http = require("http");
const orig = http.Server.prototype.emit;

http.Server.prototype.emit = function (ev, req, res) {
  if (req && req.headers && !req.headers.hasOwnProperty) {
    Object.setPrototypeOf(req.headers, Object.prototype);
  }
  return orig.apply(this, arguments);
};
