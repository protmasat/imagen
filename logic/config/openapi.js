const YAML = require("yaml");
const path = require("path");
const fs = require("fs");
const swaggerUi = require("swagger-ui-express");
const OpenApiValidator = require("express-openapi-validator");

const specPath = path.join(__dirname, "..", "docs", "openapi.yaml");
const spec = YAML.parse(fs.readFileSync(specPath, "utf8"));

function setupOpenApi(app) {
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(spec));

  app.use(
    OpenApiValidator.middleware({
      apiSpec: specPath,
      validateRequests: true,
      ignoreUndocumented: true,
    }),
  );
}

module.exports = setupOpenApi;
