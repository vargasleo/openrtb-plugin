export interface FieldSpec {
    name: string;
    type: string;
    required: string;
    description: string;
    default?: string;
    values?: string[];
    added_in_26?: boolean;
}
export interface ObjectSpec {
    name: string;
    description: string;
    fields: FieldSpec[];
}
export declare const openrtbSpec: Record<string, ObjectSpec>;
export declare const fieldsAddedIn26: string[];
export declare const substitutionMacros: {
    macro: string;
    description: string;
}[];
