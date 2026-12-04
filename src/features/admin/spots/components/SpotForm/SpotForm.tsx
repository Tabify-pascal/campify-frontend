/**
 * @file SpotForm.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-13
 */

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "../../../../../components/ui/Button/Button";
import FormField from "../../../../../components/ui/Forms/FormField/FormField";
import FormRow from "../../../../../components/ui/Forms/FormRow/FormRow";
import type { Camping } from "../../../../campings/types/Camping";


import FeatureFields from "../FeatureFields/FeatureFields";

import {
    spotSchema,
    type SpotFormData,
    type SpotFormInput,
} from "../../schemas/spotSchema";

import styles from "./SpotForm.module.css";
import ImageUploadField from "../../../../../components/ui/Forms/ImageUploadField/ImageUploadField";

type Props = {
    defaultValues?: Partial<SpotFormInput>;
    currentImageUrl?: string;
    onSubmit: (data: SpotFormData) => void;
    isSubmitting?: boolean;
    submitLabel?: string;
    requireImage?: boolean;
    campings: Camping[];
};

/**
 * Provides a form for creating and editing camping spots.
 *
 * @param props - The camping spot form configuration.
 * @param props.defaultValues - Optional initial form values.
 * @param props.currentImageUrl - The optional URL of the existing image.
 * @param props.onSubmit - Callback receiving the validated form data.
 * @param props.isSubmitting - Whether a save request is in progress.
 * @param props.submitLabel - The optional submit button label.
 * @param props.requireImage - Controls whether the existing image
 * retention hint is displayed.
 * @param props.campings - The available campings for selection.
 */
export default function SpotForm({
    defaultValues,
    onSubmit,
    isSubmitting = false,
    submitLabel = "Opslaan",
    currentImageUrl,
    requireImage = false,
    campings,
}: Props) {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<SpotFormInput, unknown, SpotFormData>({
        resolver: zodResolver(spotSchema),
        defaultValues: {
            campingId: "",
            name: "",
            description: "",
            capacity: 2,
            pricePerNight: 30,
            size: 100,
            electricity: true,
            waterConnection: false,
            features: [],
            ...defaultValues,
        },
    });

    return (
        <form
            className={styles.form}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
        >
            <FormField
                label="Naam"
                htmlFor="name"
                error={errors.name?.message}
            >
                <input
                    id="name"
                    {...register("name")}
                />
            </FormField>

            <FormField
                label="Beschrijving"
                htmlFor="description"
                error={errors.description?.message}
            >
                <textarea
                    id="description"
                    rows={5}
                    {...register("description")}
                />
            </FormField>

            <FormField
                label="Camping"
                htmlFor="campingId"
                error={errors.campingId?.message}
            >
                <select
                    id="campingId"
                    {...register("campingId")}
                >
                    {campings.map((camping) => (
                        <option
                            key={camping.id}
                            value={camping.id}
                        >
                            {camping.name}
                        </option>
                    ))}
                </select>
            </FormField>

            <FormRow>
                <FormField
                    label="Capaciteit"
                    htmlFor="capacity"
                    error={errors.capacity?.message}
                >
                    <input
                        id="capacity"
                        type="number"
                        min="1"
                        {...register("capacity")}
                    />
                </FormField>

                <FormField
                    label="Prijs per nacht"
                    htmlFor="pricePerNight"
                    error={errors.pricePerNight?.message}
                >
                    <input
                        id="pricePerNight"
                        type="number"
                        min="1"
                        step="0.01"
                        {...register("pricePerNight")}
                    />
                </FormField>
            </FormRow>

            <FormField
                label="Oppervlakte in m²"
                htmlFor="size"
                error={errors.size?.message}
            >
                <input
                    id="size"
                    type="number"
                    min="1"
                    {...register("size")}
                />
            </FormField>

            <ImageUploadField
                id="image"
                currentImageUrl={currentImageUrl}
                currentImageAlt="Huidige campingplaats"
                inputProps={register("image")}
                error={
                    typeof errors.image?.message === "string"
                        ? errors.image.message
                        : undefined
                }
                hint={
                    !requireImage && currentImageUrl
                        ? "Laat dit veld leeg om de huidige afbeelding te behouden."
                        : undefined
                }
            />

            <div className={styles.checkboxGroup}>
                <label className={styles.checkbox}>
                    <input
                        type="checkbox"
                        {...register("electricity")}
                    />
                    <span>Elektriciteit aanwezig</span>
                </label>

                <label className={styles.checkbox}>
                    <input
                        type="checkbox"
                        {...register("waterConnection")}
                    />
                    <span>Wateraansluiting aanwezig</span>
                </label>
            </div>

            <FeatureFields
                control={control}
                register={register}
                errors={errors}
            />

            <Button
                as="button"
                type="submit"
                disabled={isSubmitting}
            >
                {isSubmitting
                    ? "Opslaan..."
                    : submitLabel}
            </Button>
        </form>
    );
}