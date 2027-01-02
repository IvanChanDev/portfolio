import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward'
import GitHubIcon from '@mui/icons-material/GitHub'
import LaunchIcon from '@mui/icons-material/Launch'
import SearchIcon from '@mui/icons-material/Search'
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore'
import {
  Box,
  Button,
  Chip,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  useTheme,
} from '@mui/material'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import type { ColumnDef, SortingState } from '@tanstack/react-table'
import { useMemo, useState } from 'react'
import { useAppStore } from '../store/useAppStore'
import type { Project } from '../types/portfolio'
import { TAG_COLORS, assignTagColors, hashTagName } from '../utils/tagColors'

export function ProjectsTable({ projects }: { projects: Project[] }) {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'year', desc: true }])
  const [pageSize, setPageSize] = useState(5)
  const projectSearch = useAppStore((state) => state.projectSearch)
  const setProjectSearch = useAppStore((state) => state.setProjectSearch)
  const theme = useTheme()
  const tagPalette = TAG_COLORS[theme.palette.mode]

  const columns = useMemo<ColumnDef<Project>[]>(
    () => [
      {
        accessorKey: 'title',
        header: 'Project',
        cell: (info) => (
          <Box>
            <Typography variant="subtitle2" fontWeight={600}>
              {info.getValue<string>()}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {info.row.original.description}
            </Typography>
          </Box>
        ),
      },
      {
        accessorKey: 'stack',
        header: 'Tech Stack',
        enableSorting: false,
        cell: (info) => {
          const techs = info.getValue<string[]>()
          const colors = assignTagColors(techs, tagPalette)
          return (
            <Stack direction="row" flexWrap="wrap" gap={0.5} sx={{ minWidth: 160 }}>
              {techs.map((tech) => {
                const tagColor = colors.get(tech)
                return (
                  <Chip
                    key={tech}
                    label={tech}
                    size="small"
                    variant="outlined"
                    sx={{
                      color: tagColor?.text,
                      borderColor: tagColor?.border,
                      backgroundColor: tagColor?.background,
                    }}
                  />
                )
              })}
            </Stack>
          )
        },
      },
      {
        accessorKey: 'type',
        header: 'Type',
        cell: (info) => {
          const type = info.getValue<string>()
          const tagColor = tagPalette[hashTagName(type) % tagPalette.length]
          return (
            <Chip
              label={type}
              size="small"
              variant="outlined"
              sx={{
                color: tagColor.text,
                borderColor: tagColor.border,
                backgroundColor: tagColor.background,
              }}
            />
          )
        },
      },
      {
        accessorKey: 'year',
        header: 'Year',
        cell: (info) => info.getValue<number>(),
      },
      {
        id: 'links',
        header: 'Links',
        enableSorting: false,
        cell: (info) => {
          const project = info.row.original
          return (
            <Stack direction="row" spacing={0.5}>
              {project.github && (
                <IconButton
                  component="a"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  size="small"
                >
                  <GitHubIcon fontSize="small" />
                </IconButton>
              )}
              {project.live && (
                <IconButton
                  component="a"
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live demo`}
                  size="small"
                >
                  <LaunchIcon fontSize="small" />
                </IconButton>
              )}
            </Stack>
          )
        },
      },
    ],
    [tagPalette],
  )

  const table = useReactTable({
    data: projects,
    columns,
    state: { sorting, globalFilter: projectSearch },
    onSortingChange: setSorting,
    onGlobalFilterChange: setProjectSearch,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  })

  return (
    <Stack spacing={2}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        alignItems={{ sm: 'center' }}
      >
        <TextField
          value={projectSearch}
          onChange={(event) => setProjectSearch(event.target.value)}
          placeholder="Search projects, stack, type…"
          size="small"
          sx={{ minWidth: { sm: 300 } }}
          slotProps={{
            input: {
              startAdornment: <SearchIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />,
            },
          }}
        />
        <Typography variant="body2" color="text.secondary">
          {table.getFilteredRowModel().rows.length} project(s)
        </Typography>
      </Stack>

      <TableContainer
        sx={{ border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper' }}
      >
        <Table sx={{ minWidth: 720 }}>
          <TableHead
            sx={{
              bgcolor: 'background.paper',
              '& .MuiTableCell-root': {
                fontWeight: 600,
                color: 'text.primary',
                borderBottom: 1,
                borderColor: 'divider',
              },
            }}
          >
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort()
                  const sorted = header.column.getIsSorted()
                  return (
                    <TableCell key={header.id}>
                      {canSort ? (
                        <Button
                          size="small"
                          color="inherit"
                          onClick={header.column.getToggleSortingHandler()}
                          endIcon={
                            sorted === 'asc' ? (
                              <ArrowUpwardIcon fontSize="small" />
                            ) : sorted === 'desc' ? (
                              <ArrowDownwardIcon fontSize="small" />
                            ) : (
                              <UnfoldMoreIcon fontSize="small" />
                            )
                          }
                          sx={{ textTransform: 'none', px: 0.5 }}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </Button>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </TableCell>
                  )
                })}
              </TableRow>
            ))}
          </TableHead>
          <TableBody
            sx={{
              '& .MuiTableRow:last-child .MuiTableCell-root': { borderBottom: 0 },
            }}
          >
            {table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                hover
                sx={{ '&:hover': { bgcolor: 'action.hover' } }}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} sx={{ py: 1.5 }}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {table.getRowModel().rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">No projects match “{projectSearch}”.</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" flexWrap="wrap">
        <FormControl size="small" sx={{ minWidth: 128 }}>
          <InputLabel id="page-size-label">Rows per page</InputLabel>
          <Select
            labelId="page-size-label"
            label="Rows per page"
            value={pageSize}
            onChange={(event) => {
              const value = Number(event.target.value)
              setPageSize(value)
              table.setPageSize(value)
            }}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
          </Select>
        </FormControl>
        <Stack direction="row" spacing={1} alignItems="center">
          <Button
            size="small"
            variant="outlined"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            Previous
          </Button>
          <Typography variant="body2" color="text.secondary">
            Page {table.getState().pagination.pageIndex + 1} of{' '}
            {Math.max(table.getPageCount(), 1)}
          </Typography>
          <Button
            size="small"
            variant="outlined"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            Next
          </Button>
        </Stack>
      </Stack>
    </Stack>
  )
}
