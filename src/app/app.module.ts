import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideHttpClient } from '@angular/common/http';
import { ProductsPageComponent } from './features/products/pages/products-page/products-page.component';
import { ProductCardComponent } from './features/products/components/product-card/product-card.component';
import { ProductListComponent } from './features/products/components/product-list/product-list.component';
import { PaginationComponent } from './shared/components/pagination/pagination.component';
import { LoaderComponent } from './shared/components/loader/loader.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductsPageComponent,
    ProductCardComponent,
    ProductListComponent,
    PaginationComponent,
    LoaderComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent]
})
export class AppModule { }
