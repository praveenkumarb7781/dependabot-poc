const express = require("express");
const _ = require("lodash");
const dayjs = require("dayjs");

const app = express();

app.get("/", (req, res) => {
  const render = _.template("Hello <%= name %>, today is <%= day %>");
  res.send(render({ name: "Dependabot PoC", day: dayjs().format("YYYY-MM-DD") }));
});

if (require.main === module) {
  app.listen(3000, "127.0.0.1", () => console.log("Listening on http://127.0.0.1:3000"));
}

module.exports = app;
