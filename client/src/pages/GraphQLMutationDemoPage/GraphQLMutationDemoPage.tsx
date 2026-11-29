import {
  Alert,
  Box,
  Stack,
  Typography,
} from '@mui/material';

import {
  CreateBreakerFamilyForm,
} from '../../graphql/components/CreateBreakerFamilyForm';
import {
  GraphQLBreakerFamilyManager,
} from '../../graphql/components/GraphQLBreakerFamilyManager';

export const GraphQLMutationDemoPage =
  () => {
    return (
      <Box>
        <Stack spacing={3}>
          <div>
            <Typography
              component="h1"
              variant="h4"
            >
              GraphQL Mutation Demo
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 1,
              }}
              variant="body1"
            >
              Create, update, and delete
              Breaker Families through
              Apollo Client and GraphQL.
            </Typography>
          </div>

          <Alert severity="info">
            The existing REST CRUD pages
            remain unchanged. This page
            demonstrates the equivalent
            write operations through
            GraphQL.
          </Alert>

          <CreateBreakerFamilyForm />

          <GraphQLBreakerFamilyManager />
        </Stack>
      </Box>
    );
  };