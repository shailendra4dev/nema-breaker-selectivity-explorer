import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material';
import { useMutation } from '@apollo/client/react';
import {
  Controller,
  useForm,
} from 'react-hook-form';
import { z } from 'zod';

import {
  UPDATE_BREAKER_FAMILY,
} from '../mutations/breakerFamilyMutations';
import {
  GET_BREAKER_FAMILIES,
} from '../queries/breakerFamilyQueries';
import type {
  BreakerFamily,
  UpdateBreakerFamilyData,
  UpdateBreakerFamilyVariables,
} from '../types/graphqlTypes';

const updateBreakerFamilySchema = z.object({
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

type UpdateBreakerFamilyFormData =
  z.infer<
    typeof updateBreakerFamilySchema
  >;

interface EditBreakerFamilyDialogProps {
  breakerFamily: BreakerFamily | null;
  open: boolean;
  onClose: () => void;
}

export const EditBreakerFamilyDialog = ({
  breakerFamily,
  open,
  onClose,
}: EditBreakerFamilyDialogProps) => {
  const {
    control,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<UpdateBreakerFamilyFormData>({
    resolver: zodResolver(
      updateBreakerFamilySchema,
    ),
    values: {
      name: breakerFamily?.name ?? '',
      description:
        breakerFamily?.description ?? '',
      status:
        breakerFamily?.status ?? 'active',
    },
  });

  const [
    updateBreakerFamily,
    {
      loading,
      error,
    },
  ] = useMutation<
    UpdateBreakerFamilyData,
    UpdateBreakerFamilyVariables
  >(UPDATE_BREAKER_FAMILY, {
    refetchQueries: [
      {
        query: GET_BREAKER_FAMILIES,
      },
    ],
    awaitRefetchQueries: true,
  });

  const onSubmit = async (
    values: UpdateBreakerFamilyFormData,
  ) => {
    if (!breakerFamily) {
      return;
    }

    await updateBreakerFamily({
      variables: {
        id: breakerFamily.id,
        input: {
          name: values.name.trim(),
          description:
            values.description.trim(),
          status: values.status,
        },
      },
    });

    onClose();
  };

  const isSaving =
    loading || isSubmitting;

  return (
    <Dialog
      fullWidth
      maxWidth="sm"
      open={open}
      onClose={
        isSaving
          ? undefined
          : onClose
      }
    >
      <DialogTitle>
        Edit Breaker Family
      </DialogTitle>

      <DialogContent>
        <Stack
          component="form"
          id="edit-breaker-family-form"
          spacing={2}
          sx={{
            pt: 1,
          }}
          onSubmit={handleSubmit(onSubmit)}
        >
          {error ? (
            <Alert severity="error">
              {error.message}
            </Alert>
          ) : null}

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
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button
          disabled={isSaving}
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          disabled={
            isSaving || !breakerFamily
          }
          form="edit-breaker-family-form"
          type="submit"
          variant="contained"
        >
          {isSaving
            ? 'Saving...'
            : 'Save changes'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};