const swaggerDocument = {

    openapi: "3.0.0",

    info: {
        title: "Task API",
        version: "1.0.0",
        description: "CRUD Task Management API"
    },

    servers: [
        {
            url: "http://localhost:3000"
        }
    ],

    paths: {

        "/tasks": {

            get: {
                summary: "Get all tasks",
                responses: {
                    200: {
                        description: "Success"
                    }
                }
            },

            post: {
                summary: "Create task",

                requestBody: {
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    title: {
                                        type: "string"
                                    }
                                }
                            }
                        }
                    }
                },

                responses: {
                    201: {
                        description: "Created"
                    },
                    400: {
                        description: "Invalid input"
                    }
                }
            }
        },

        "/tasks/{id}": {

            get: {
                summary: "Get task by id",

                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer"
                        }
                    }
                ],

                responses: {
                    200: {
                        description: "Success"
                    },
                    404: {
                        description: "Not found"
                    }
                }
            },

            put: {
                summary: "Update task",

                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer"
                        }
                    }
                ],

                responses: {
                    200: {
                        description: "Updated"
                    }
                }
            },

            delete: {
                summary: "Delete task",

                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer"
                        }
                    }
                ],

                responses: {
                    204: {
                        description: "Deleted"
                    }
                }
            }
        }
    }
};

module.exports = swaggerDocument;