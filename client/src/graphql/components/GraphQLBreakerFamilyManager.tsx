import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import {
  useMutation,
  useQuery,
} from '@apollo/client/react';
import { useState } from 'react';

import {
  DELETE_BREAKER_FAMILY,
} from '../mutations/breakerFamilyMutations';
import {
  GET_BREAKER_FAMILIES,
} from '../queries/breakerFamilyQueries';
import type {
  BreakerFamily,
  DeleteBreakerFamilyData,
  DeleteBreakerFamilyVariables,
  GetBreakerFamiliesData,
} from '../types/graphqlTypes';
import {
  EditBreakerFamilyDialog,
} from './EditBreakerFamilyDialog';

export const GraphQLBreakerFamilyManager =
  () => {
    const [
      selectedBreakerFamily,
      setSelectedBreakerFamily,
    ] = useState<BreakerFamily | null>(
      null,
    );

    const [
      breakerFamilyToDelete,
      setBreakerFamilyToDelete,
    ] = useState<BreakerFamily | null>(
      null,
    );

    const [
      successMessage,
      setSuccessMessage,
    ] = useState<string | null>(null);

    const {
      data,
      loading,
      error,
      refetch,
    } = useQuery<GetBreakerFamiliesData>(
      GET_BREAKER_FAMILIES,
    );

    const [
      deleteBreakerFamily,
      {
        loading: isDeleting,
        error: deleteError,
      },
    ] = useMutation<
      DeleteBreakerFamilyData,
      DeleteBreakerFamilyVariables
    >(DELETE_BREAKER_FAMILY, {
      refetchQueries: [
        {
          query: GET_BREAKER_FAMILIES,
        },
      ],
      awaitRefetchQueries: true,
    });

    const breakerFamilies =
      data?.breakerFamilies ?? [];

    const handleDelete = async () => {
      if (!breakerFamilyToDelete) {
        return;
      }

      setSuccessMessage(null);

      const result =
        await deleteBreakerFamily({
          variables: {
            id: breakerFamilyToDelete.id,
          },
        });

      const payload =
        result.data?.deleteBreakerFamily;

      if (payload?.success) {
        setSuccessMessage(
          payload.message,
        );
      }

      setBreakerFamilyToDelete(null);
    };

    return (
      <>
        <Paper
          variant="outlined"
          sx={{
            p: 3,
          }}
        >
          <Stack spacing={3}>
            <Stack
              direction={{
                xs: 'column',
                sm: 'row',
              }}
              sx={{
                alignItems: {
                  xs: 'flex-start',
                  sm: 'center',
                },
                justifyContent: 'space-between',
              }}
              spacing={2}
            >
              <div>
                <Typography
                  component="h2"
                  variant="h6"
                >
                  Breaker Families
                </Typography>

                <Typography
                  color="text.secondary"
                  variant="body2"
                >
                  Loaded with Apollo Client
                  and managed using GraphQL
                  mutations.
                </Typography>
              </div>

              <Button
                disabled={loading}
                variant="outlined"
                onClick={() => {
                  void refetch();
                }}
              >
                Refresh
              </Button>
            </Stack>

            {successMessage ? (
              <Alert
                severity="success"
                onClose={() => {
                  setSuccessMessage(null);
                }}
              >
                {successMessage}
              </Alert>
            ) : null}

            {deleteError ? (
              <Alert severity="error">
                {deleteError.message}
              </Alert>
            ) : null}

            {error ? (
              <Alert severity="error">
                {error.message}
              </Alert>
            ) : null}

            {loading ? (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  py: 6,
                }}
              >
                <CircularProgress />
              </Box>
            ) : null}

            {!loading &&
            !error &&
            breakerFamilies.length === 0 ? (
              <Alert severity="info">
                No breaker families were
                found.
              </Alert>
            ) : null}

            {!loading &&
            !error &&
            breakerFamilies.length > 0 ? (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>
                        Name
                      </TableCell>

                      <TableCell>
                        Description
                      </TableCell>

                      <TableCell>
                        Status
                      </TableCell>

                      <TableCell align="right">
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {breakerFamilies.map(
                      (breakerFamily) => (
                        <TableRow
                          key={
                            breakerFamily.id
                          }
                          hover
                        >
                          <TableCell>
                            {
                              breakerFamily.name
                            }
                          </TableCell>

                          <TableCell>
                            {
                              breakerFamily.description
                            }
                          </TableCell>

                          <TableCell>
                            <Chip
                              color={
                                breakerFamily.status ===
                                'active'
                                  ? 'success'
                                  : 'default'
                              }
                              label={
                                breakerFamily.status
                              }
                              size="small"
                            />
                          </TableCell>

                          <TableCell align="right">
                            <Stack
                              direction="row"
                              spacing={1}
                              sx={{ justifyContent: 'flex-end' }}
                            >
                              <Button
                                size="small"
                                onClick={() => {
                                  setSelectedBreakerFamily(
                                    breakerFamily,
                                  );
                                }}
                              >
                                Edit
                              </Button>

                              <Button
                                color="error"
                                size="small"
                                onClick={() => {
                                  setBreakerFamilyToDelete(
                                    breakerFamily,
                                  );
                                }}
                              >
                                Delete
                              </Button>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ),
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : null}
          </Stack>
        </Paper>

        <EditBreakerFamilyDialog
          breakerFamily={
            selectedBreakerFamily
          }
          open={Boolean(
            selectedBreakerFamily,
          )}
          onClose={() => {
            setSelectedBreakerFamily(null);
          }}
        />

        <Dialog
          open={Boolean(
            breakerFamilyToDelete,
          )}
          onClose={
            isDeleting
              ? undefined
              : () => {
                  setBreakerFamilyToDelete(
                    null,
                  );
                }
          }
        >
          <DialogTitle>
            Delete Breaker Family
          </DialogTitle>

          <DialogContent>
            <DialogContentText>
              Are you sure you want to
              delete{' '}
              <strong>
                {
                  breakerFamilyToDelete?.name
                }
              </strong>
              ? This action cannot be
              undone.
            </DialogContentText>
          </DialogContent>

          <DialogActions>
            <Button
              disabled={isDeleting}
              onClick={() => {
                setBreakerFamilyToDelete(
                  null,
                );
              }}
            >
              Cancel
            </Button>

            <Button
              color="error"
              disabled={isDeleting}
              variant="contained"
              onClick={() => {
                void handleDelete();
              }}
            >
              {isDeleting
                ? 'Deleting...'
                : 'Delete'}
            </Button>
          </DialogActions>
        </Dialog>
      </>
    );
  };