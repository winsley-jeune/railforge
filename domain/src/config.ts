import {z} from "zod";

export const cableDiameterSchema = z.enum(["1/8","3/16","1/4"]);
export type CableDiameter = z.infer<typeof cableDiameterSchema>;
export const mountSchema = z.enum(["surface","fascia"]);
export type Mount = z.infer<typeof mountSchema>;
export const fittingKindSchema = z.enum(["swage","swageless","turnbuckle"]);
export type FittingKind = z.infer<typeof fittingKindSchema>;

export const railingConfigSchema = z.object({
    lengthFt:z.number().positive(),
    posts:z.number().int().min(2),
    cableDiameter: cableDiameterSchema,
    mount:mountSchema,
    fittingKind: fittingKindSchema,
})

export type RailingConfig = z.infer<typeof railingConfigSchema>