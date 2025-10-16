"use client";
import React, { useState, useMemo } from "react";
import {
  Table, TableHead, TableRow, TableCell,
  TableBody, TableContainer, Paper, TextField,
  IconButton, Pagination, Stack
} from "@mui/material";
import { ArrowUpward, ArrowDownward } from "@mui/icons-material";

// Dummy Data
const initialData = [
  { name: "Alice", email: "alice@example.com", age: 25, role: "Developer" },
  { name: "Bob", email: "bob@example.com", age: 30, role: "Designer" },
  { name: "Charlie", email: "charlie@example.com", age: 28, role: "Manager" },
  { name: "David", email: "david@example.com", age: 35, role: "Tester" },
  { name: "Eve", email: "eve@example.com", age: 27, role: "Developer" },
  { name: "Frank", email: "frank@example.com", age: 29, role: "Designer" },
  { name: "Grace", email: "grace@example.com", age: 26, role: "Manager" },
  { name: "Hank", email: "hank@example.com", age: 31, role: "Tester" },
  { name: "Ivy", email: "ivy@example.com", age: 24, role: "Developer" },
  { name: "Jack", email: "jack@example.com", age: 33, role: "Designer" },
  { name: "Karen", email: "karen@example.com", age: 29, role: "Manager" },
  { name: "Leo", email: "leo@example.com", age: 27, role: "Tester" },
  { name: "Mona", email: "mona@example.com", age: 32, role: "Developer" },
  { name: "Nick", email: "nick@example.com", age: 34, role: "Designer" },
  { name: "Olivia", email: "olivia@example.com", age: 26, role: "Manager" },
  { name: "Paul", email: "paul@example.com", age: 28, role: "Tester" },
  { name: "Quinn", email: "quinn@example.com", age: 29, role: "Developer" },
  { name: "Rita", email: "rita@example.com", age: 30, role: "Designer" },
  { name: "Sam", email: "sam@example.com", age: 35, role: "Manager" },
  { name: "Tina", email: "tina@example.com", age: 25, role: "Tester" }
];

export default function DataTable() {
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  // Filtering
  const filteredData = useMemo(() => {
    return initialData.filter(item =>
      Object.values(item).some(val =>
        String(val).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search]);

  // Sorting
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    return [...filteredData].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key])
        return sortConfig.direction === "asc" ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key])
        return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(sortedData.length / rowsPerPage);
  const paginatedData = sortedData.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  // Dynamic visible page numbers
  const getVisiblePages = () => {
    let start = Math.max(1, page - 4);
    let end = Math.min(totalPages, start + 9);
    if (end - start < 9) start = Math.max(1, end - 9);
    const pages = [];
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  const requestSort = key => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  return (
    <Paper sx={{ p: 2 }}>
      <TextField
        fullWidth
        label="Search..."
        variant="outlined"
        size="small"
        sx={{ mb: 2 }}
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {["name", "email", "age", "role"].map(column => (
                <TableCell
                  key={column}
                  onClick={() => requestSort(column)}
                  sx={{ cursor: "pointer", fontWeight: "bold" }}
                >
                  {column.charAt(0).toUpperCase() + column.slice(1)}
                  {sortConfig.key === column && (
                    <IconButton size="small">
                      {sortConfig.direction === "asc" ? (
                        <ArrowUpward fontSize="inherit" />
                      ) : (
                        <ArrowDownward fontSize="inherit" />
                      )}
                    </IconButton>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedData.map((row, index) => (
              <TableRow key={index}>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.age}</TableCell>
                <TableCell>{row.role}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination Section */}
      <Stack direction="row" justifyContent="center" spacing={1} sx={{ mt: 2 }}>
        <IconButton
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          ◀
        </IconButton>

        {getVisiblePages().map(num => (
          <IconButton
            key={num}
            color={num === page ? "primary" : "default"}
            onClick={() => setPage(num)}
          >
            {num}
          </IconButton>
        ))}

        <IconButton
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          ▶
        </IconButton>
      </Stack>
    </Paper>
  );
}
