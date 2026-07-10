import swaggerJsDoc from "swagger-jsdoc"
import swaggerUi from "swagger-ui-express"
const SwaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "System Manager API Notes",
            version:'1.0.0',
        },
        components: {
            securitySchemes: {
                bearAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                    description: "Nhập token"
                }
    }
}
    },
    apis: ["./src/docs/*.js"]
}
 const swagger = swaggerJsDoc(SwaggerOptions)
export const swaggerDocs = (app) => {
    app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swagger))
}
