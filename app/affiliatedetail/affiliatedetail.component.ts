import { Component, OnInit, Injectable, Inject } from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";
import {Location} from '@angular/common';

import {
  FormBuilder,
  Validators,
  FormArray,
  FormControl,
  FormGroup,
} from "@angular/forms";
import { AuthService } from "../auth/auth.service";
import { HomeserviceService } from "../pages/home/services/homeservice.service";
import { environment } from "../../../src/environments/environment.prod";
import { Router, ActivatedRoute } from "@angular/router";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { PLATFORM_ID } from "@angular/core";
import { DOCUMENT, isPlatformBrowser, isPlatformServer } from "@angular/common";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { ListservService } from "./affiliateserv.service";


@Injectable()
@Component({
  selector: "app-listingdetail",
  templateUrl: "./affiliatedetail.component.html",
  styleUrls: ["./affiliatedetail.component.css"],
  host: { class: "single-listing-page" },
})
export class AffiliateDetailComponent implements OnInit {
  enqsucc: any;
  enqerr: any;
  enqloader: any;
  mobilereg = /^\+?\d{2}[- ]?\d{3}[- ]?\d{5}$/;

  preloader = "";

  getListingUrl = environment.apiUrl + "listings/listings/";
  pslug = this.route.snapshot.paramMap.get("slug");

  seopath = environment.sitepath;
  seourl = environment.apiUrl + "listings/listings/" + this.pslug;
  seometa: any;
  curpage = environment.siteUrl + "listing/" + this.pslug;
  nofoundlisting = "";
  affiliateImgPath = environment.affiliateImgPath;
  
  pcontents: any;
  crating: any;
  cimg: any;
  listlogo: any;
  socialmedia: any;
  profshow: any;
  reviewshow: any;
  logpath = environment.apiUrl;
  avatar: any;
  mapurl: any;
  source: string = "";
  pageUrl = environment.siteUrl + "/listing/" + this.pslug;
  urlSafe: SafeResourceUrl;
  urlMap: SafeResourceUrl;
  locmap: any;
  notfree: any;
  freelist = environment.freePackage;
  reviewlistUrl = environment.apiUrl + "listings/reviews/list/parent/";
  reviewArray: any;
  relatedUrl = environment.apiUrl + "listings/listings/id/";
  relatedArray: any;
  reviewsucc: any;
  reviewerr: any;
  joinloader: any;
  joinsucc: any;
  joinerr: any;

  fb_rating: any;
  tw_follower: any;
  fb_images: any;

  isLoggedIn = "";
  logeduser: any;
  logedname: any;
  imgPath: any;
  siteUrl = environment.siteUrl;
  twfeed: any;
  twfeedlisting: any;
  profupdate: boolean;
  vcategory_url: any;
  vcollection: any;
  vid: any;
  isMobileDevice: boolean;
  affiliateData: any;
  asinDataAPI: any;

  constructor(
    private formBuilder: FormBuilder,
    private fb: FormBuilder,
    private authService: AuthService,
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    public homeserv: HomeserviceService,
    private meta: Meta,
    private title: Title,
    @Inject(DOCUMENT) private doc,
    @Inject(PLATFORM_ID) private _platformId: Object,
    public sanitizer: DomSanitizer,
    public api: ListservService,
    private location: Location
  ) {
    

    this.imgPath = environment.imgPath;
    this.homeserv.affiliateDetails(this.pslug).subscribe((res) => {
      this.affiliateData = res;
      this.asinDataAPI = res;
      console.log(this.affiliateData,'affiliate list');
      this.setSeo();
    });
  }

  async ngOnInit() {
    setTimeout(function () {
      document.getElementById("preloader").style.display = "none";
    }, 1200);
  }

  redirecttobuyurl(url){
    window.open(url, '_blank').focus();
  }

  scroll(id) {
    let el = document.getElementById(id);
    el.scrollIntoView({behavior: "smooth", block: "end", inline: "nearest"});
  }

  /* SEO SETTINGS */
  setSeo() {
   
        this.seometa = this.affiliateData.affiliate;

        if (this.seometa.seo_title) {
          this.title.setTitle(this.seometa.seo_title);
          this.meta.updateTag({
            name: "twitter:title",
            content: this.seometa.seo_title
          });
          this.meta.updateTag({
            name: "og:title",
            content: this.seometa.seo_title
          });
        }

        this.meta.addTag({
          property: "og:url",
          content: this.seopath + "" + this.router.url
        });

        if (this.seometa.seo_desc) {
          this.meta.updateTag({
            name: "description",
            content: this.seometa.seo_desc
          });
          this.meta.addTag({
            property: "og:description",
            content: this.seometa.seo_desc
          });

          this.meta.updateTag({
            name: "twitter:description",
            content: this.seometa.seo_desc
          });
        }
        if (this.seometa.seo_keywords) {
          this.meta.updateTag({
            name: "keywords",
            content: this.seometa.seo_keywords
          });
    }

    let product_image = '';
    if(this.asinDataAPI.asin_data!=""){
      product_image = this.asinDataAPI.asin_data.original.data.product.main_image.link;
    }else{
      product_image = this.affiliateImgPath+this.affiliateData.affiliate.image;
    }
    
    this.meta.updateTag({
      name: "og:image",
      content: product_image
    });

    this.meta.updateTag({
      name: "twitter:image",
      content: product_image
    });


    let link: HTMLLinkElement = this.doc.createElement("link");
    link.setAttribute("rel", "canonical");
    this.doc.head.appendChild(link);
    link.setAttribute("href", this.seopath + "/sales");
  }
}
