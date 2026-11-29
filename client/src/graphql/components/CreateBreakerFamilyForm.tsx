import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Button,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useMutation } from '@apollo/client/react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import {
  CREATE_BREAKER_FAMILY,
} from '../mutations/breakerFamilyMutations';
import {
  GET_BREAKER_FAMILIES,
} from '../queries/breakerFamilyQueries';
import type {
  CreateBreakerFamilyData,
  CreateBreakerFamilyVariables,
} from '../types/graphqlTypes';

const createBreakerFamilySchema = z.object({
  name: z
    .string()
    .trim()
    .min(
      2,
      'Name must contain at least 2 characters.',
    )
    .max(
      100,
      'Name cannot exceed 100 characters.',
    ),

  description: z
    .string()
    .trim()
    .min(
      5,
      'Description must contain at least 5 characters.',
    )
    .max(
      500,
      'Description cannot exceed 500 characters.',
    ),

  status: z.enum([
    'active',
    'inactive',
  ]),
});

type CreateBreakerFamilyFormData =
  z.infer<
    typeof createBreakerFamilySchema
  >;

const defaultValues:
CreateBreakerFamilyFormData = {
  name: '',
  description: '',
  status: 'active',
};

export const CreateBreakerFamilyForm = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<CreateBreakerFamilyFormData>({
    resolver: zodResolver(
      createBreakerFamilySchema,
    ),
    defaultValues,
  });

  const [
    createBreakerFamily,
    {
      loading,
      error,
      data,
      reset: resetMutation,
    },
  ] = useMutation<
    CreateBreakerFamilyData,
    CreateBreakerFamilyVariables
  >(CREATE_BREAKER_FAMILY, {
    refetchQueries: [
      {
        query: GET_BREAKER_FAMILIES,
      },
    ],
    awaitRefetchQueries: true,
  });

  const onSubmit = async (
    values: CreateBreakerFamilyFormData,
  ) => {
    resetMutation();

    await createBreakerFamily({
      variables: {
        input: {
          name: values.name.trim(),
          description:
            values.description.trim(),
          status: values.status,
        },
      },
    });

    reset(defaultValues);
  };

  const isSaving =
    loading || isSubmitting;

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 3,
      }}
    >
      <Stack spacing={3}>
        <div>
          <Typography
            component="h2"
            variant="h6"
          >
            Create Breaker Family
          </Typography>

          <Typography
            color="text.secondary"
            variant="body2"
          >
            This form sends a GraphQL mutation
            through Apollo Client.
          </Typography>
        </div>

        {error ? (
          <Alert severity="error">
            {error.message}
          </Alert>
        ) : null}

        {data ? (
          <Alert severity="success">
            Breaker family{' '}
            <strong>
              {data.createBreakerFamily.name}
            </strong>{' '}
            was created successfully.
          </Alert>
        ) : null}

        <Stack
          component="form"
          spacing={2}
          onSubmit={handleSubmit(onSubmit)}
        >
          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <TextField
                {...field}
                autoFocus
                disabled={isSaving}
                error={Boolean(errors.name)}
                helperText={
                  errors.name?.message
                }
                label="Name"
                fullWidth
              />
            )}
          />

          <Controller
            control={control}
            name="description"
            render={({ field }) => (
              <TextField
                {...field}
                disabled={isSaving}
                error={Boolean(
                  errors.description,
                )}
                helperText={
                  errors.description?.message
                }
                label="Description"
                minRows={3}
                multiline
                fullWidth
              />
            )}
          />

          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <TextField
                {...field}
                disabled={isSaving}
                error={Boolean(errors.status)}
                helperText={
                  errors.status?.message
                }
                label="Status"
                select
                fullWidth
              >
                <MenuItem value="active">
                  Active
                </MenuItem>

                <MenuItem value="inactive">
                  Inactive
                </MenuItem>
              </TextField>
            )}
          />

          <Button
            disabled={isSaving}
            type="submit"
            variant="contained"
          >
            {isSaving
              ? 'Creating...'
              : 'Create with GraphQL'}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
};