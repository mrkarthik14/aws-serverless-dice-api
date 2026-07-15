export const handler = async (event) => {
  const params = event.queryStringParameters || {};

  const sides = parseInt(params.sides) || 6;

  if (sides < 2 || sides > 100) {
    return {
      statusCode: 400,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        error: "Sides must be between 2 and 100.",
      }),
    };
  }

  const result = Math.floor(Math.random() * sides) + 1;

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sides,
      roll: result,
    }),
  };
};