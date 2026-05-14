import { Injectable } from '@angular/core';

import { ApiService } from '../../core/api/api.service';
import { Goal } from '../models/goal.model';

@Injectable({
  providedIn: 'root'
})
export class GoalApiService {
  constructor(private readonly api: ApiService) {}

  getGoals() {
    return this.api.get<Goal[]>('/api/goals');
  }
}
