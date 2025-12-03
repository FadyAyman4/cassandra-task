const { getClient } = require("@/lib/cassandra");
const cassandra = require("cassandra-driver");

export async function POST(request) {
	try {
		const body = await request.json();
		const { col1Name, col1Value, col2Name, col2Value } = body;

		if (!col1Name || !col1Value || !col2Name || !col2Value) {
			return Response.json(
				{ error: "All fields are required" },
				{ status: 400 }
			);
		}

		const client = await getClient();

		// Generate UUID and timestamp
		const id = cassandra.types.Uuid.random();
		const created_at = new Date();

		const insertQuery = `
      INSERT INTO dynamic_table (id, created_at, ${col1Name}, ${col2Name})
      VALUES (?, ?, ?, ?)
    `;

		await client.execute(insertQuery, [id, created_at, col1Value, col2Value], {
			prepare: true
		});

		return Response.json({
			success: true,
			message: "Row inserted successfully",
			data: {
				id: id.toString(),
				created_at: created_at.toISOString(),
				[col1Name]: col1Value,
				[col2Name]: col2Value
			}
		});
	} catch (error) {
		console.error("Insert error:", error);
		return Response.json({ error: error.message }, { status: 500 });
	}
}
