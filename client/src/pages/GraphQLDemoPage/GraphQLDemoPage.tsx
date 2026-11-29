import {
  Alert,
  Box,
  CircularProgress,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { useGraphQLBreakerFamilies } from "../../graphql/hooks/useGraphQLBreakerFamilies";
import { useGraphQLBreakers } from "../../graphql/hooks/useGraphQLBreakers";
import { useGraphQLSelectivityRecords } from "../../graphql/hooks/useGraphQLSelectivityRecords";

export function GraphQLDemoPage() {
  const breakerFamiliesQuery = useGraphQLBreakerFamilies();
  const breakersQuery = useGraphQLBreakers();
  const selectivityRecordsQuery =
    useGraphQLSelectivityRecords();

  const isLoading =
    breakerFamiliesQuery.loading ||
    breakersQuery.loading ||
    selectivityRecordsQuery.loading;

  const error =
    breakerFamiliesQuery.error ??
    breakersQuery.error ??
    selectivityRecordsQuery.error;

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          py: 8,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">
        Failed to load GraphQL data: {error.message}
      </Alert>
    );
  }

  const breakerFamilies =
    breakerFamiliesQuery.data?.breakerFamilies ?? [];

  const breakers =
    breakersQuery.data?.breakers ?? [];

  const selectivityRecords =
    selectivityRecordsQuery.data?.selectivityRecords ?? [];

  return (
    <Stack spacing={3}>
      <Box>
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
        >
          GraphQL Demo
        </Typography>

        <Typography color="text.secondary">
          Data on this page is loaded through Apollo Client
          and the GraphQL API.
        </Typography>
      </Box>

      {/* Breaker Families */}

      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Breaker Families
        </Typography>

        <Divider sx={{ mb: 2 }} />

        {breakerFamilies.length === 0 ? (
          <Typography color="text.secondary">
            No breaker families found.
          </Typography>
        ) : (
          <Stack spacing={2}>
            {breakerFamilies.map((family) => (
              <Box key={family.id}>
                <Typography sx={{ fontWeight: 600 }}>
                  {family.name}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {family.description ?? "No description"}
                </Typography>

                <Typography variant="caption">
                  Status: {family.status}
                </Typography>
              </Box>
            ))}
          </Stack>
        )}
      </Paper>

      {/* Breakers */}

      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Breakers
        </Typography>

        <Divider sx={{ mb: 2 }} />

        {breakers.length === 0 ? (
          <Typography color="text.secondary">
            No breakers found.
          </Typography>
        ) : (
          <Stack spacing={2}>
            {breakers.map((breaker) => (
              <Box key={breaker.id}>
                <Typography sx={{ fontWeight: 600 }}>
                  {breaker.catalogNumber}
                </Typography>

                <Typography variant="body2">
                  Ampere Rating: {breaker.ampereRating} A
                </Typography>

                <Typography variant="body2">
                  Poles: {breaker.poles}
                </Typography>

                <Typography variant="body2">
                  Voltage Rating: {breaker.voltageRating} V
                </Typography>

                <Typography variant="body2">
                  Interrupting Rating:{" "}
                  {breaker.interruptingRatingKa} kA
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Family:{" "}
                  {breaker.family?.name ?? "Unknown"}
                </Typography>

                <Typography variant="caption">
                  Status: {breaker.status}
                </Typography>
              </Box>
            ))}
          </Stack>
        )}
      </Paper>

      {/* Selectivity Records */}

      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Selectivity Records
        </Typography>

        <Divider sx={{ mb: 2 }} />

        {selectivityRecords.length === 0 ? (
          <Typography color="text.secondary">
            No selectivity records found.
          </Typography>
        ) : (
          <Stack spacing={2}>
            {selectivityRecords.map((record) => (
              <Box key={record.id}>
                <Typography sx={{ fontWeight: 600 }}>
                  {record.upstreamBreaker?.catalogNumber ??
                    "Unknown"}
                  {" → "}
                  {record.downstreamBreaker?.catalogNumber ??
                    "Unknown"}
                </Typography>

                <Typography variant="body2">
                  Voltage: {record.voltage} V
                </Typography>

                <Typography variant="body2">
                  Selectivity: {record.selectivityKa} kA
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Upstream Rating:{" "}
                  {record.upstreamBreaker?.ampereRating ??
                    "N/A"}{" "}
                  A
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Downstream Rating:{" "}
                  {record.downstreamBreaker?.ampereRating ??
                    "N/A"}{" "}
                  A
                </Typography>
              </Box>
            ))}
          </Stack>
        )}
      </Paper>
    </Stack>
  );
}