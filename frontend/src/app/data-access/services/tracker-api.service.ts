import { Injectable } from '@angular/core';

import { ApiService } from '../../core/api/api.service';

@Injectable({
  providedIn: 'root'
})
export class TrackerApiService {
  constructor(private readonly api: ApiService) {}

  getMonthlyProgress(month: string) {
    return this.api.get(`/api/tracker?month=${month}`);
  }
}
