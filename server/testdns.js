const dns = require("dns").promises;

dns.resolveSrv("_mongodb._tcp.blogcluster.isr03hq.mongodb.net")
  .then(console.log)
  .catch(console.error);