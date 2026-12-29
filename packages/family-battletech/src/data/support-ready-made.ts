// Official Support Vehicles that mordel.net does not have (it lists no Support Vehicles at all), offered ready-made on the Classic home. Figures from Technical Readout: Vehicle Annex, Revised (2013); the first
// three were previewed in Commando Quarterly 6. The Raptor shares the Ranger's entry there. Years as the Master Unit List has them, read from the unit files of MegaMek.
import type { SupportItem } from "./solaris7-support";
import type { SupportVehicleRecord } from "../rules/support-vehicle/sv";

export const VEHICLE_ANNEX = "Technical Readout: Vehicle Annex, Revised";

export interface ReadyMadeSupport {
  readonly id: string;
  readonly chassis: string;
  readonly model: string;
  readonly tons: number;
  readonly year: number;
  readonly page: number;
  readonly build: Pick<SupportVehicleRecord, "motive" | "cruise" | "engine" | "structure" | "fuelTons" | "turret" | "armor" | "fireControl"> & Partial<Pick<SupportVehicleRecord, "heatSinks" | "quirks" | "extraCrew">>;
  readonly items: readonly SupportItem[];
  readonly note?: string;
}

export const SUPPORT_READY_MADE: readonly ReadyMadeSupport[] = [
  {
    id: "annex-cellco-ranger", chassis: "CellCo Ranger", model: "UPU-3000", tons: 17, year: 3022, page: 36,
    build: { motive: "tracked", cruise: 3, engine: { type: "ice", rating: "C", alternateFuel: true }, structure: { rating: "C", mods: ["armored"] }, fuelTons: 0.5, turret: true, armor: { bar: 8, rating: "D", points: { f: 11, l: 7, r: 7, b: 7, t: 6 } }, fireControl: "none", quirks: [{ id: "easy_maintain" }] },
    items: [["machine-gun-is", "t"], ["ammo-machine-gun-is", "body", 1, 0.5], ["sprayer-vehicular-is", "f"], ["sprayer-vehicular-is", "b"], ["searchlight-handheld-is", "f", 2], ["searchlight-handheld-is", "t"], ["compartment-infantry-is", "body", 1, 1], ["cargo-liquid-is", "body", 1, 0.955]],
    note: "The book gives its 38 points of armor 2.5 tons. TechManual makes them 2 tons, which leaves half a ton open here.",
  },
  {
    id: "annex-raptor", chassis: "Raptor", model: "", tons: 15, year: 3059, page: 37,
    build: { motive: "tracked", cruise: 4, engine: { type: "fuel-cell", rating: "E" }, structure: { rating: "E", mods: [] }, fuelTons: 0.5, turret: true, armor: { bar: 8, rating: "E", points: { f: 10, l: 6, r: 6, b: 5, t: 6 } }, fireControl: "basic", heatSinks: { count: 2 } },
    items: [["er-small-laser-is", "t"], ["compartment-infantry-is", "body", 1, 3]],
  },
  {
    id: "annex-crimson-streak", chassis: "Champion Hoversports Crimson Streak Hover Racer", model: "", tons: 3.5, year: 3065, page: 57,
    build: { motive: "hover", cruise: 17, engine: { type: "fuel-cell", rating: "E" }, structure: { rating: "E", mods: ["ultra-light"] }, fuelTons: 0.451, turret: false, armor: { bar: 8, rating: "E", points: { f: 2, l: 2, r: 2, b: 1 } }, fireControl: "none" },
    items: [["seating-standard-is", "body"], ["cargo-standard-is", "body", 1, 0.053]],
    note: "The book gives it BAR 8 armor. TechManual allows an ultra-light chassis BAR 5 at most, so the rules check objects to it; it stands here as printed.",
  },
  {
    id: "annex-cs535", chassis: "Champion Hoversports CS535 Hover Car", model: "", tons: 3, year: 3065, page: 57,
    build: { motive: "hover", cruise: 15, engine: { type: "ice", rating: "E" }, structure: { rating: "E", mods: ["ultra-light"] }, fuelTons: 0.1, turret: false, armor: { bar: 2, rating: "E", points: { f: 1, l: 1, r: 1, b: 1 } }, fireControl: "none" },
    items: [["seating-standard-is", "body", 2], ["cargo-standard-is", "body", 1, 0.214]],
  },
];
