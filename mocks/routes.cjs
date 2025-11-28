module.exports = [
  {
    id: "get-users",
    url: "/api/users",
    method: "GET",
    variants: [
      {
        id: "success",
        type: "json",
        options: {
          status: 200,
          body: [
            { id: 1, name: "John Doe" },
            { id: 2, name: "Emma" }
          ]
        }
      }
    ]
  }
];
