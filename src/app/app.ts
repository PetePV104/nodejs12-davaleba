import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [FormsModule, CommonModule],
})
export class AppComponent {
  countries = [
    { id: 1, name: 'საქართველო' },
    { id: 2, name: 'გერმანია' },
  ];

  cities = [
    { id: 10, name: 'თბილისი', country: 1 },
    { id: 11, name: 'ბათუმი', country: 1 },
    { id: 20, name: 'ბერლინი', country: 2 },
  ];

  selectedCountry: any = '';
  selectedCity: any = '';
  color: string = '';
  fullbody: string = '';
  active: boolean = false;

  submittedData: any = null;

  get filteredCities() {
    return this.cities.filter((c) => c.country == this.selectedCountry);
  }

  submit(form: any) {
    if (form.valid) {
      this.submittedData = {
        country: this.countries.find((c) => c.id == this.selectedCountry),
        city: this.cities.find((c) => c.id == this.selectedCity),
        color: this.color,
        fullbody: this.fullbody,
        active: this.active,
      };
    }
  }
}
