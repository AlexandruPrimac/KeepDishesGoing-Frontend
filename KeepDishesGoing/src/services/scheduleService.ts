import {api} from "./api";

export type DishAction = {
    dishId: string;
    type: "PUBLISH" | "UNPUBLISH";
};

export type ScheduleRequest = {
    runAt: string; // ISO datetime string
    actions: DishAction[];
};

/**
 * Schedule dish publication or unpublication for a restaurant.
 */
export async function scheduleDishPublish(restaurantId: string, schedule: ScheduleRequest): Promise<void> {
    await api.post(`/api/restaurants/${restaurantId}/menu/dishes/schedule-publish`, schedule);
}
