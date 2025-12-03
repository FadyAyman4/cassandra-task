"use client";

import { useState, useEffect } from "react";

export default function CassandraPage() {
	const [rows, setRows] = useState([]);
	const [columns, setColumns] = useState([]);

	// Task 1: Create Table
	const [col1Name, setCol1Name] = useState("");
	const [col2Name, setCol2Name] = useState("");

	// Task 2: Insert Row
	const [insertCol1, setInsertCol1] = useState("");
	const [insertCol2, setInsertCol2] = useState("");

	// Task 3: Update Row
	const [updateId, setUpdateId] = useState("");
	const [updateTimestamp, setUpdateTimestamp] = useState("");
	const [updateColumn, setUpdateColumn] = useState("");
	const [updateValue, setUpdateValue] = useState("");

	// Task 4: Delete Row
	const [deleteId, setDeleteId] = useState("");
	const [deleteTimestamp, setDeleteTimestamp] = useState("");

	const [message, setMessage] = useState("");

	useEffect(() => {
		fetchRows();
		fetchSchema();
	}, []);

	const fetchRows = async () => {
		try {
			const res = await fetch("/api/list");
			const data = await res.json();
			setRows(data.data || []);
		} catch (error) {
			console.error("Error fetching rows:", error);
		}
	};

	const fetchSchema = async () => {
		try {
			const res = await fetch("/api/schema");
			const data = await res.json();
			setColumns(data.columns || []);
		} catch (error) {
			console.error("Error fetching schema:", error);
		}
	};

	const handleCreateTable = async () => {
		if (!col1Name || !col2Name) {
			setMessage("⚠️ Please fill in both column names");
			return;
		}

		try {
			const res = await fetch("/api/create-table", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ col1Name, col2Name })
			});

			const data = await res.json();

			if (data.success) {
				setMessage("✅ Table created successfully!");
				setColumns([col1Name, col2Name]);
				setUpdateColumn(col1Name);
				fetchRows();
			} else {
				setMessage("❌ " + data.error);
			}
		} catch (error) {
			setMessage("❌ Error: " + error.message);
		}
	};

	const handleInsert = async () => {
		if (!insertCol1 || !insertCol2 || columns.length === 0) {
			setMessage("⚠️ Please create table first and fill all fields");
			return;
		}

		try {
			const res = await fetch("/api/insert", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					col1Name: columns[0],
					col1Value: insertCol1,
					col2Name: columns[1],
					col2Value: insertCol2
				})
			});

			const data = await res.json();

			if (data.success) {
				setMessage("✅ Row inserted successfully!");
				setInsertCol1("");
				setInsertCol2("");
				fetchRows();
			} else {
				setMessage("❌ " + data.error);
			}
		} catch (error) {
			setMessage("❌ Error: " + error.message);
		}
	};

	const handleUpdate = async () => {
		if (!updateId || !updateTimestamp || !updateColumn || !updateValue) {
			setMessage("⚠️ Please fill all update fields");
			return;
		}

		try {
			const res = await fetch("/api/update", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					id: updateId,
					created_at: updateTimestamp,
					columnToUpdate: updateColumn,
					newValue: updateValue
				})
			});

			const data = await res.json();

			if (data.success) {
				setMessage("✅ Row updated successfully!");
				setUpdateId("");
				setUpdateTimestamp("");
				setUpdateValue("");
				fetchRows();
			} else {
				setMessage("❌ " + data.error);
			}
		} catch (error) {
			setMessage("❌ Error: " + error.message);
		}
	};

	const handleDelete = async () => {
		if (!deleteId || !deleteTimestamp) {
			setMessage("⚠️ Please fill ID and timestamp");
			return;
		}

		try {
			const res = await fetch("/api/delete", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					id: deleteId,
					created_at: deleteTimestamp
				})
			});

			const data = await res.json();

			if (data.success) {
				setMessage("✅ Row deleted successfully!");
				setDeleteId("");
				setDeleteTimestamp("");
				fetchRows();
			} else {
				setMessage("❌ " + data.error);
			}
		} catch (error) {
			setMessage("❌ Error: " + error.message);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
			<div className="max-w-7xl mx-auto">
				<h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
					Cassandra CRUD Interface
				</h1>

				{/* Message Display */}
				{message && (
					<div className="mb-6 p-4 bg-white rounded-lg shadow-md border-l-4 border-blue-500">
						<p className="text-gray-700">{message}</p>
					</div>
				)}

				{/* Display All Rows */}
				<div className="bg-white rounded-xl shadow-lg p-6 mb-8">
					<div className="flex justify-between items-center mb-4">
						<h2 className="text-2xl font-bold text-gray-800">📋 All Records</h2>
						<button
							onClick={() => {
								fetchRows();
								fetchSchema();
							}}
							className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold shadow-md">
							🔄 Refresh
						</button>
					</div>

					<div className="overflow-x-auto">
						{rows.length > 0 ? (
							<table className="w-full border-collapse">
								<thead>
									<tr className="bg-gray-100">
										<th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
											ID
										</th>
										<th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
											Created At
										</th>
										{columns.map((col) => (
											<th
												key={col}
												className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
												{col}
											</th>
										))}
									</tr>
								</thead>
								<tbody>
									{rows.map((row, idx) => (
										<tr key={idx} className="hover:bg-gray-50">
											<td className="px-4 py-3 text-sm text-gray-800 border font-mono text-xs">
												{row.id?.substring(0, 8)}...
											</td>
											<td className="px-4 py-3 text-sm text-gray-800 border">
												{new Date(row.created_at).toLocaleString()}
											</td>
											{columns.map((col) => (
												<td
													key={col}
													className="px-4 py-3 text-sm text-gray-800 border">
													{row[col]}
												</td>
											))}
										</tr>
									))}
								</tbody>
							</table>
						) : (
							<p className="text-gray-500 text-center py-8">
								No data yet. Create a table and insert rows to get started.
							</p>
						)}
					</div>

					<p className="mt-4 text-sm text-gray-600">
						Total: <strong>{rows.length}</strong> documents
					</p>
				</div>

				{/* Two Column Grid for Tasks */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
					{/* Task 1: Create Table */}
					<div className="bg-white rounded-xl shadow-lg overflow-hidden">
						<div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
							<h3 className="text-xl font-bold text-white flex items-center gap-2">
								<span className="bg-white text-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
									1
								</span>
								Create Table
							</h3>
						</div>
						<div className="p-6 space-y-4">
							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									Column 1 Name
								</label>
								<input
									type="text"
									value={col1Name}
									onChange={(e) => setCol1Name(e.target.value)}
									placeholder="e.g., name"
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
								/>
							</div>

							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									Column 2 Name
								</label>
								<input
									type="text"
									value={col2Name}
									onChange={(e) => setCol2Name(e.target.value)}
									placeholder="e.g., age"
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
								/>
							</div>

							<button
								onClick={handleCreateTable}
								className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-md">
								Create Table
							</button>

							<p className="text-xs text-gray-500 mt-2">
								Creates table with: id (UUID), created_at (timestamp), and your
								2 custom columns. Primary Key: (id, created_at)
							</p>
						</div>
					</div>

					{/* Task 2: Insert Row */}
					<div className="bg-white rounded-xl shadow-lg overflow-hidden">
						<div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
							<h3 className="text-xl font-bold text-white flex items-center gap-2">
								<span className="bg-white text-green-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
									2
								</span>
								Insert Rows
							</h3>
						</div>
						<div className="p-6 space-y-4">
							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									{columns[0] || "Column 1"}
								</label>
								<input
									type="text"
									value={insertCol1}
									onChange={(e) => setInsertCol1(e.target.value)}
									placeholder={`Enter ${columns[0] || "value"}`}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
								/>
							</div>

							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									{columns[1] || "Column 2"}
								</label>
								<input
									type="text"
									value={insertCol2}
									onChange={(e) => setInsertCol2(e.target.value)}
									placeholder={`Enter ${columns[1] || "value"}`}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
								/>
							</div>

							<button
								onClick={handleInsert}
								className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-md">
								Insert Row
							</button>

							<p className="text-xs text-gray-500 mt-2">
								Insert at least 5 rows. ID and timestamp are auto-generated.
							</p>
						</div>
					</div>

					{/* Task 3: Update Row */}
					<div className="bg-white rounded-xl shadow-lg overflow-hidden">
						<div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
							<h3 className="text-xl font-bold text-white flex items-center gap-2">
								<span className="bg-white text-orange-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
									3
								</span>
								Update Row
							</h3>
						</div>
						<div className="p-6 space-y-4">
							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									Row ID (UUID)
								</label>
								<input
									type="text"
									value={updateId}
									onChange={(e) => setUpdateId(e.target.value)}
									placeholder="Copy from table above"
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none font-mono text-sm"
								/>
							</div>

							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									Timestamp (created_at)
								</label>
								<input
									type="text"
									value={updateTimestamp}
									onChange={(e) => setUpdateTimestamp(e.target.value)}
									placeholder="Copy timestamp from table"
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-sm"
								/>
							</div>

							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									Column to Update
								</label>
								<select
									value={updateColumn}
									onChange={(e) => setUpdateColumn(e.target.value)}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none">
									{columns.length > 0 ? (
										columns.map((col) => (
											<option key={col} value={col}>
												{col}
											</option>
										))
									) : (
										<option value="">Create table first</option>
									)}
								</select>
							</div>

							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									New Value
								</label>
								<input
									type="text"
									value={updateValue}
									onChange={(e) => setUpdateValue(e.target.value)}
									placeholder="Enter new value"
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
								/>
							</div>

							<button
								onClick={handleUpdate}
								className="w-full px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold shadow-md">
								Update Row
							</button>
						</div>
					</div>

					{/* Task 4: Delete Row */}
					<div className="bg-white rounded-xl shadow-lg overflow-hidden">
						<div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-4">
							<h3 className="text-xl font-bold text-white flex items-center gap-2">
								<span className="bg-white text-red-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
									4
								</span>
								Delete Row
							</h3>
						</div>
						<div className="p-6 space-y-4">
							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									Row ID (UUID)
								</label>
								<input
									type="text"
									value={deleteId}
									onChange={(e) => setDeleteId(e.target.value)}
									placeholder="Copy from table above"
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none font-mono text-sm"
								/>
							</div>

							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									Timestamp (created_at)
								</label>
								<input
									type="text"
									value={deleteTimestamp}
									onChange={(e) => setDeleteTimestamp(e.target.value)}
									placeholder="Copy timestamp from table"
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none text-sm"
								/>
							</div>

							<button
								onClick={handleDelete}
								className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold shadow-md">
								Delete Row
							</button>

							<p className="text-xs text-gray-500 mt-2">
								⚠️ Both ID and timestamp are required due to composite primary
								key.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
