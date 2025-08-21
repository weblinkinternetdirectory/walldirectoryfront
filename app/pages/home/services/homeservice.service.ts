import { Injectable, Component } from "@angular/core";
import { environment } from "../../../../../src/environments/environment.prod";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Router } from "@angular/router";

@Injectable({
  providedIn: "root"
})
export class HomeserviceService {
  serviceCateUrl = environment.apiUrl + "home/top-categories";
  cateCont: any;

  serviceStateUrl = environment.apiUrl + "home/top-regions";
  stateCont: any;

  newListingUrl = environment.apiUrl + "home/new-businesses";
  bussCont: any;

  fourServiceUrl = environment.apiUrl + "home/promos";
  exploreCont: any;
  engageCont: any;
  shopCont: any;
  reviewCont: any;

  newReviewsUrl = environment.apiUrl + "home/new-reviews";
  newreviewCont: any;

  listCateUrl = environment.apiUrl + "listings/categories";
  listcateCont: any;

  listregionUrl = environment.apiUrl + "listings/regions";
  listregionCont: any;

  categoriesUrl = environment.shoppingUrl + "affiliate/vendor/category/"+environment.vendor;
  categoryData: any;

  affiliateUrl = environment.shoppingUrl + "affiliate/category/affiliate/";
  affiliateData: any;

  affiliateDetailsURL = environment.shoppingUrl + "affiliate/";

  constructor(private http: HttpClient, private router: Router) {}

  findService() {
    return this.http.get(this.serviceCateUrl);
  }

  listCate() {
    return this.http.get(this.listCateUrl);
  }

  shoppingCategory() {
    return this.http.get(this.categoriesUrl);
  }

  affiliateList(id, vendor, page=0) {
    let url = this.affiliateUrl+id+'/'+vendor+'/'+page;
    return this.http.get(url);
  }

  affiliateDetails(id) {
    let url = this.affiliateDetailsURL+id;
    //alert(url)
    return this.http.get(url);
  }

  listRegion() {
    return this.http.get(this.listregionUrl);
  }

  stateService() {
    return this.http.get(this.serviceStateUrl);
  }

  newBusiness() {
    return this.http.get(this.newListingUrl);
  }

  exploreSec() {
    return this.http.get(this.fourServiceUrl + "/1312");
  }

  enagageSec() {
    return this.http.get(this.fourServiceUrl + "/1313");
  }

  shopSec() {
    return this.http.get(this.fourServiceUrl + "/1314");
  }

  reviewSec() {
    return this.http.get(this.fourServiceUrl + "/1315");
  }

  newReviews() {
    return this.http.get(this.newReviewsUrl);
  }
}
