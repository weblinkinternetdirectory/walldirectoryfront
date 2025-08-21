import { Component, OnInit, Injectable, Inject } from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";
import { environment } from "../../../environments/environment.prod";
import { Router, ActivatedRoute } from "@angular/router";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { PLATFORM_ID } from "@angular/core";
import { DOCUMENT, isPlatformBrowser, isPlatformServer } from "@angular/common";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import * as moment from "moment";
import { EmbedVideoService } from 'ngx-embed-video';
import { HomeserviceService } from "./../../pages/home/services/homeservice.service";

@Component({
  selector: 'app-videocate',
  templateUrl: './videocate.component.html',
  styleUrls: ['./videocate.component.css']
})
export class VideocateComponent implements OnInit {

  cate_url = this.route.snapshot.paramMap.get("slug");
  category_url = environment.apiUrl + 'listings/categories/slug/' + this.cate_url;

  seopath = environment.sitepath;
  seourl = environment.apiUrl + "listings/categories/slug/" + this.cate_url;
  seometa: any;

  apiCateUrl = environment.apiUrl + "videos/related/category/";

  /*  https://walldirectory.com/v2/api/videos/related/category/134 */
  /* videocate_url = environment.apiUrl + "videos"; */
  imgPath: any;
  lscounts: any;
  config: any;
  collection: any;
  tot: any;
  next = 1;
  prev = 0;
  p: number = 1;
  currentpage = 1;
  wall_channel = 'https://www.googleapis.com/youtube/v3/search?key=AIzaSyDswCVXfW8YNGIbnMqMBywuY0bg3nvTvCw&channelId=UC7yI1_30JukkT4YT-6tG22Q&part=snippet,id&order=date&maxResults=10';
  wall_videos: any;
  public catename: any;
  cateid: any;
  affiliateData: any;
  affiliateImgPath = environment.affiliateImgPath;
  
  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private meta: Meta,
    private title: Title,
    @Inject(DOCUMENT) private doc,
    private _sanitizer: DomSanitizer,
    @Inject(PLATFORM_ID) private _platformId: Object,
    public sanitizer: DomSanitizer,
    public homeserv: HomeserviceService,
  ) {

    this.getProducts(this.cate_url);
    
    this.http.get(this.category_url).subscribe(cate => {
      
      console.log('cate___',cate);

      this.catename = cate['data'][0].name;
      if (cate['data'][0].id) {       
        //alert(this.apiCateUrl + cate['data'][0].id + '?page=1');        
        this.cateid = cate['data'][0].id;
        //alert(this.apiCateUrl + this.cateid + '?page=1')
        this.http.get(this.apiCateUrl + this.cateid + '?page=1').subscribe(res => {
          
          console.log('res___',res);

          this.collection = res['list'];
          this.lscounts = res['count'];
          this.tot = res['pages'];
          /* console.log(this.collection); */
        });
      }
    });
    this.wallvideos();
    this.setSeo();

    this.config = {
      currentPage: 1,
      itemsPerPage: 10
    };
  }

  ngOnInit() {
  }

  getProducts(slug){
    this.homeserv.affiliateList(slug, environment.vendor).subscribe((res) => {
      this.affiliateData = res;
      console.log(this.affiliateData,'affiliate list');
    });
  }

  wallvideos() {
    this.http.get(this.wall_channel).subscribe(
      (res: any) => {
        this.wall_videos = res.items;
        /* console.log(this.wall_videos); */
      },
      (msg: any) => {
        console.log(msg);
      }
    );
  }


  /* SEO SETTINGS */
  setSeo() {
    console.log(this.catename + " : ");
    this.http.get(this.seourl).subscribe(
      (res: any) => {
        /* console.log(this.catename +" : " +); */
        this.seometa = res.data;
        /*  console.log(this.seometa[0].meta.title); */
        if (this.seometa[0].meta.title) {
          this.title.setTitle("Video :" + this.seometa[0].meta.title);
          this.meta.updateTag({
            name: "twitter:title",
            content: this.catename + " : " + this.seometa[0].meta.title
          });
          this.meta.updateTag({
            name: "og:title",
            content: this.catename + " : " + this.seometa[0].meta.title
          });
        }

        this.meta.addTag({
          property: "og:url",
          content: this.seopath + "" + this.router.url
        });

        if (this.seometa[0].meta.description) {
          this.meta.updateTag({
            name: "description",
            content: this.seometa[0].meta.description
          });
          this.meta.addTag({
            property: "og:description",
            content: this.seometa[0].meta.description
          });
          this.meta.updateTag({
            name: "twitter:description",
            content: this.seometa[0].meta.description
          });
        }
        if (this.seometa[0].meta.keywords) {
          this.meta.updateTag({
            name: "keywords",
            content: this.seometa[0].meta.keywords
          });
        }
      },
      (msg: any) => {
        //console.log(msg);
      }
    );

    let link: HTMLLinkElement = this.doc.createElement("link");
    link.setAttribute("rel", "canonical");
    this.doc.head.appendChild(link);
    link.setAttribute("href", this.seopath + "/video-category/" + this.cate_url);
  }

  getVideos(p) {
    //alert(this.apiCateUrl)
    this.http.get(this.apiCateUrl + this.cateid + '?page=' + p).subscribe(
      (res: any) => {
        //alert(res['list'])
        this.collection = res['list'];
        this.lscounts = res['count'];
        this.tot = res['pages'];
      });
    var pv = document.querySelector(".btn-prev");
    this.currentpage = p;
    if (p == 1) {
      pv.classList.toggle("disable");
    } else {
      pv.classList.remove("disable");
    }
  }

  prevContent(event) {
    var c_page = event.target.getAttribute("data-cpage");
    console.log('c_page');
    this.next = parseInt(c_page);
    this.prev = c_page - 1;

    if (c_page == 1) {
      var pv = document.querySelector(".btn-prev");
      pv.setAttribute("data-cpage", "0");

      var b = document.querySelector(".btn-next");
      b.setAttribute("data-cpage", "1");
      this.getVideos(1);
      setTimeout(function () {
        document.getElementById("videowrapper").scrollIntoView({ behavior: "smooth" });
      }, 2000);

    } else {
      console.log("else this.next" + this.next + "__this.prev_" + this.prev);
      this.getVideos(c_page);
      var p = document.querySelector(".btn-prev");
      p.setAttribute("data-cpage", "" + this.prev);
      console.log('--' + this.next);
      var b = document.querySelector(".btn-next");
      b.setAttribute("data-cpage", "" + this.next);
      setTimeout(function () {
        document.getElementById("videowrapper").scrollIntoView({ behavior: "smooth" });
      }, 2000);
    }

  }

  nextContent(event) {
    var c_page = event.target.getAttribute("data-cpage");
    var newcpage = parseInt(c_page);
    this.next = newcpage + 1;
    this.prev = this.next - 1;

    if (this.next == 1) {
      var b = document.querySelector(".btn-next");
      b.setAttribute("data-cpage", "1");
      var p = document.querySelector(".btn-prev");
      p.setAttribute("data-cpage", "0");
      this.getVideos(1);
      setTimeout(function () {
        document.getElementById("videowrapper").scrollIntoView({ behavior: "smooth" });
      }, 2000);
    } else {
      if (this.tot == newcpage) {
        console.log("next if");
        var b = document.querySelector(".btn-next");
        b.classList.toggle("disable");
        console.log('no more post');
      } else {
        var b = document.querySelector(".btn-next");
        b.setAttribute("data-cpage", "" + this.next);
        var p = document.querySelector(".btn-prev");
        p.setAttribute("data-cpage", "" + this.prev);
        this.getVideos(this.next);
        setTimeout(function () {
          document.getElementById("videowrapper").scrollIntoView({ behavior: "smooth" });
        }, 2000);
      }
    }
  }

}
