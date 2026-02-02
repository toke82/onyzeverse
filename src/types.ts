/**
 * Types for Onyzeverse entities
 */

export type SoloonColor = 'blue' | 'red' | 'purple' | 'white';
export type ComethDirection = 'up' | 'down' | 'left' | 'right';

export interface Position {
    row: number;
    column: number;
}

export interface BaseEntity extends Position {
    userId: string;
}

export interface PolyanetEntity extends BaseEntity {
    type: 'POLYANET';
}

export interface SoloonEntity extends BaseEntity {
    type: 'SOLOON';
    color: SoloonColor;
}

export interface ComethEntity extends BaseEntity {
    type: 'COMETH';
    direction: ComethDirection;
}

export type CelestialEntity = PolyanetEntity | SoloonEntity | ComethEntity;

export interface GoalMap {
    goal: (string | null)[][];
}