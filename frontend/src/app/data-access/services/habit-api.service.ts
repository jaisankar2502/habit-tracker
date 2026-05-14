import { Injectable } from '@angular/core';

import { ApiService } from '../../core/api/api.service';
import { Habit } from '../models/habit.model';

@Injectable({
  providedIn: 'root'
})
export class HabitApiService {
  constructor(private readonly api: ApiService) {}

  getHabits() {
    return this.api.get<{ habits: Habit[] }>('/api/habits');
  }
}
