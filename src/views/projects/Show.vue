<template>
  <div v-if="pgLoading" class="loadingLogo">
    <img src="/assets/img/logo/charity-logo.png" alt="children's heart logo" />
  </div>
  <div v-else class="">
    <vue-headful
      :title="getTitleSeo()"
      :description="getDescSeo()"
      :keywords="getKeywordsSeo()"
    />

    <Banner
      :background="item.image ? item.image.url : ''"
      :title="!pgLoading ? row.title : ''"
      :subtitle="!pgLoading ? row.category.name : ''"
      :redirectTo2="!pgLoading ? '/categories/' + row.category.slug : ''"
    >
    </Banner>

    <section class="cases-details-area pt-50">
      <div class="container">
        <div class="row">
          <div class="col-xl-8 col-lg-8 col-md-12">
            <div class="details-left-area pb-50">
              <div
                class="cases cases-wrapper-box wow fadeInUp2 animated"
                data-wow-delay=".2s"
              >
                <div class="cases__content">
                  <div class="cases__box mb-40">
                    <div
                      v-if="(!galleries || !galleries.length) && !row.image"
                      class="Home-slider-slide item pos-rel d-flex align-items-center"
                      style="
                        background-image: url('/assets/img/logo/min-logo.png');
                        height: 192px;
                      "
                    ></div>
                    <div
                      v-if="(!galleries || !galleries.length) && row.image"
                      class="Home-slider-slide item pos-rel d-flex align-items-center"
                      :style="
                        'background-image: url(' + row.image
                          ? row.image.url
                          : '/assets/img/logo/min-logo.png' +
                            ');height:500px:width: 500px; background-size: 100% 100%'
                      "
                    ></div>

                    <carousel
                      class="home-main-carousel moving-waves"
                      v-if="!pgLoading && galleries"
                      :rtl="$i18n.locale == 'ar' ? true : false"
                      :autoplay="true"
                      :items="1"
                      :nav="true"
                      :dots="false"
                      :navText="[
                        `<i class='fa fa-angle-right'></i>`,
                        `<i class='fa fa-angle-left'></i>`,
                      ]"
                    >
                      <div v-for="(item, idx) in galleries" :key="idx">
                        <div
                          v-if="item.image_url"
                          class="Home-slider-slide item single-slider pos-rel d-flex align-items-center"
                          :style="
                            'background-image: url(' +
                              item.image_url +
                              ');height:430px'
                          "
                        ></div>
                        <iframe
                          v-if="item.video_url"
                          class="Home-slider-slide item single-slider pos-rel d-flex align-items-center"
                          style="height: 430px"
                          :src="item.video_url"
                        >
                        </iframe>
                      </div>
                    </carousel>
                  </div>

                  <h2 class="single-case-details-title">
                    {{ row.title }}
                  </h2>
                  <div
                    class="col-xl-4 col-lg-4 col-md-12 d-block d-lg-none mb-10"
                  >
                  <div class="details-right-area">
              <div class="widget grey-bg2 mb-30">
                <div class="widget-post cases-information" id="donate">
                  <!-- <h3 class="cases-title">{{ $t("app.donation_values") }}</h3> -->
                  <div
                    class="doante-select-area mt-0 wow fadeInUp2 animated"
                    data-wow-delay=".1s"
                  >
                    <div class="input-donate">
                      <!-- donation options -->
                      <!-- <button
                        class="cont_btn"
                        :style="
                          $i18n.locale == 'ar'
                            ? 'font-size:16px'
                            : 'font-size:13px'
                        "
                        v-for="(row, index) in values"
                        :key="index"
                        @click="changeAmount(index, row)"
                        :class="
                          amount == row && !custom_amount.length ? 'active' : ''
                        "
                      >
                        {{ row }}

                        <span class="usd" v-if="locale == 'ar'">
                          {{ currency == "KWD" ? "د.ك" : "ريال" }}
                        </span>
                        <span class="usd" v-else>
                          {{ currency == "SAR" ? "SAR" : "KWD" }}
                        </span>
                      </button> -->
                    </div>

                    <!-- <h6
                      v-if="row.allow_donate_other_amount"
                      class="text-center my-4"
                    >
                      {{ $t("app.enter_Amount") }}
                    </h6>

                    <div
                      v-if="row.allow_donate_other_amount"
                      class="donate-cart pos-rel"
                    >
                      <form class="donate-btn pos-rel">
                        <input
                          type="number"
                          min="1"
                          class="input-donat"
                          v-model="custom_amount"
                          :placeholder="$t('app.enter_amount')"
                        />
                      </form>

                      <div class="plus-minus">
                        <div
                          :style="[
                            locale == 'ar' ? { right: '0px' } : { left: '0px' },
                          ]"
                          class="cart inc"
                        >
                          <i
                            style="padding: 25px"
                            :class="[
                              locale == 'ar'
                                ? 'far fa-chevron-right'
                                : 'far fa-chevron-left',
                            ]"
                            @click="incrementCustomAmount()"
                          ></i>
                        </div>
                        <div
                          :style="[
                            locale == 'ar' ? { left: '0px' } : { right: '0px' },
                          ]"
                          class="cart dec"
                        >
                          <i
                            style="padding: 25px"
                            :class="[
                              locale == 'ar'
                                ? 'far fa-chevron-left'
                                : 'far fa-chevron-right',
                            ]"
                            @click="decrementCustomAmount()"
                          ></i>
                        </div>

                        <div class="d-flex mt-3 single-case-btns-section">
                          <button
                            class="theme_btn theme_btn_bg"
                            :style="$i18n.locale == 'en' ? 'padding:17px' : ''"
                            @click="addToCart()"
                          >
                            {{ $t("app.donate") }}
                          </button>
                        </div>
                      </div>
                    </div> -->

                    <div class="single-case-btns-section">
                      <!-- donate button in project details -->
                      <!-- <button
                        class="theme_btn theme_btn_bg w-100"
                        :style="$i18n.locale == 'en' ? 'padding:17px' : '' "
                        @click="openPopup()"
                      >
                        {{ $t("app.donate_Now") }}
                      </button> -->
                      <!-- <button
                        class="theme_btn theme_btn_bg"
                        @click="navigateToCart"
                      >
                        <i class="far fa-shopping-cart"></i>
                      </button> -->
                      <button
                        class="theme_btn theme_btn_bg w-100 mt-10 case-whatsapp"
                        @click="msgWhatsapp(row.title)"
                      >
                      {{ $t("app.contact") }}
                        <i class="fab fa-whatsapp"></i>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- <div class="widget-post">
                      <h3 class="cases-title mb-30">مشاريع متعلقة</h3>
                      <div class="post d-flex align-items-center mb-20">
                        <div class="post__thumb mr-20">
                          <img src="assets/img/cases/20.jpg" alt="" />
                        </div>
                        <div class="post__content">
                          <h5>
                            <a href="#">{{$t('app.project')}} خريجات ثانويه جمانة بنت ابي طالب</a>
                          </h5>
                          <a class="view_btn" href="#">تفاصيل المشروع</a>
                        </div>
                      </div>
                      <div class="post d-flex align-items-center mb-20">
                        <div class="post__thumb mr-20">
                          <img src="assets/img/cases/21.jpg" alt="" />
                        </div>
                        <div class="post__content">
                          <h5><a href="#">الآبار الجوفية في السودان</a></h5>
                          <a class="view_btn" href="#">تفاصيل المشروع</a>
                        </div>
                      </div>
                      <div class="post d-flex align-items-center mb-20">
                        <div class="post__thumb mr-20">
                          <img src="assets/img/cases/22.jpg" alt="" />
                        </div>
                        <div class="post__content">
                          <h5><a href="#">كسوة الشتاء</a></h5>
                          <a class="view_btn" href="#">تفاصيل المشروع</a>
                        </div>
                      </div>
                      <div class="post d-flex align-items-center mb-20">
                        <div class="post__thumb mr-20">
                          <img src="assets/img/cases/23.jpg" alt="" />
                        </div>
                        <div class="post__content">
                          <h5><a href="#">عمليات العيون في اليمن</a></h5>
                          <a class="view_btn" href="#">تفاصيل المشروع</a>
                        </div>
                      </div>
                      <div class="post d-flex align-items-center mb-20">
                        <div class="post__thumb mr-20">
                          <img src="assets/img/cases/24.jpg" alt="" />
                        </div>
                        <div class="post__content">
                          <h5>
                            <a href="#">توفير مقاعد متحركة لذوي الاحتياجات</a>
                          </h5>
                          <a class="view_btn" href="#">تفاصيل المشروع</a>
                        </div>
                      </div>
                    </div> -->
              </div>
            </div>
                  </div>
                  <div class="cases--author d-flex align-items-center mb-25">
                    <flag
                      v-if="row.country"
                      :iso="row.country.ccode"
                      style="font-size: 35px; border-radius: 50%"
                    />
                    <div class="mx-2 align-items-start">
                      <h4 class="semi-02-title m-0">
                        {{ row.country ? row.country.name : "" }}
                      </h4>
                      <span>
                        <!-- <strong>خيري</strong> -  -->

                        {{ $t("app.target") }} {{ row.target }}
                        {{ $t("app.kwd") }}</span
                      >
                    </div>
                  </div>

                  <div v-if="row.allow_progress_bar" class="cases-meta">
                    <div class="cases-progress">
                      <h4 class="funding semi-02-title">
                        {{ $t("app.collect") }}
                        <span>{{ row.paid }} {{ $t("app.dinar") }}</span>
                      </h4>
                      <div class="progress">
                        <div
                          class="progress-bar wow fadeInLeft animated"
                          data-wow-delay="0.3s"
                          role="progressbar"
                          style="height: 7px"
                          :style="'width:' + row.percentage + '%'"
                          :aria-valuenow="row.percentage"
                          aria-valuemin="0"
                          aria-valuemax="100"
                        >
                          <h3>{{ row.percentage }}%</h3>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="cases-feature mb-20">
                <div v-html="row.body"></div>
                <br />

                <h4 class="mb-4 mt-4">{{ $t("app.share") }}</h4>
                <div class="row">
                  <div class="teams__thumb--social" style="display: contents">
                    <a
                      :href="
                        'https://facebook.com/sharer/sharer.php?u=' +
                          current_url
                      "
                      target="_blank"
                    >
                      <i class="fab fa-facebook-f"></i>
                      <i class="fab fa-facebook-f"></i>
                    </a>
                    <a
                      :href="'https://twitter.com/share?url=' + current_url"
                      target="_blank"
                    >
                      <i class="fab fa-twitter"></i>
                      <i class="fab fa-twitter"></i>
                    </a>
                    <!-- <a
                  :href="
                    'https://pinterest.com/pin/create/bookmarklet/?&amp;url=' +
                    current_url
                  "
                  target="_blank"
                >
                  <i class="fab fa-pinterest"></i>
                  <i class="fab fa-pinterest"></i>
                </a> -->
                    <a
                      :href="
                        'https://www.linkedin.com/shareArticle?url=' +
                          current_url
                      "
                      target="_blank"
                    >
                      <i class="fab fa-linkedin"></i>
                      <i class="fab fa-linkedin"></i>
                    </a>
                    <a href="javascript:;" @click="addToShares(row.id)">
                      <i class="far fa-share"></i>
                      <i class="far fa-share"></i>
                    </a>
                  </div>
                  <!-- <div class="article-tags">
                  <span>
                      <i class="far fa-share"></i>
                  </span>
                  <a href="javascript:;" @click.prevent="copyUrl()">
                      {{ $t('project.share') }}
                  </a>
              </div> -->
                </div>
                <!-- <h3 class="cases-title mb-20">لماذا تتبرع لهذا المشروع ؟</h3>
                    <p class="mb-30">
                      هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم
                      توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا
                      النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف
                      التى يولدها التطبيق. إذا كنت تحتاج إلى عدد أكبر من الفقرات.
                    </p>
                    <div class="row">
                      <div class="col-xl-6">
                        <div class="cases-single fix mb-30">
                          <div class="cases-single__icon">
                            <i class="far fa-check"></i>
                          </div>
                          <div class="cases-single__content fix ml-25">
                            <h5>نحن جديرون بالثقة</h5>
                            <p>
                              هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة،
                              لقد تم توليد هذا النص من مولد النص العربى
                            </p>
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-6">
                        <div class="cases-single fix mb-30">
                          <div class="cases-single__icon">
                            <i class="far fa-check"></i>
                          </div>
                          <div class="cases-single__content fix ml-25">
                            <h5>نحن جديرون بالثقة</h5>
                            <p>
                              هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة،
                              لقد تم توليد هذا النص من مولد النص العربى
                            </p>
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-6">
                        <div class="cases-single fix mb-30">
                          <div class="cases-single__icon">
                            <i class="far fa-check"></i>
                          </div>
                          <div class="cases-single__content fix ml-25">
                            <h5>نحن جديرون بالثقة</h5>
                            <p>
                              هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة،
                              لقد تم توليد هذا النص من مولد النص العربى
                            </p>
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-6">
                        <div class="cases-single fix mb-30">
                          <div class="cases-single__icon">
                            <i class="far fa-check"></i>
                          </div>
                          <div class="cases-single__content fix ml-25">
                            <h5>نحن جديرون بالثقة</h5>
                            <p>
                              هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة،
                              لقد تم توليد هذا النص من مولد النص العربى
                            </p>
                          </div>
                        </div>
                      </div>
                    </div> -->
              </div>
            </div>
          </div>
          <div class="col-xl-4 col-lg-4 col-md-12 d-none d-lg-block">
            <div class="details-right-area">
              <div class="widget grey-bg2 mb-30">
                <div class="widget-post cases-information" id="donate">
                  <!-- <h3 class="cases-title">{{ $t("app.donation_values") }}</h3> -->
                  <div
                    class="doante-select-area mt-0 wow fadeInUp2 animated"
                    data-wow-delay=".1s"
                  >
                    <div class="input-donate">
                      <!-- donation options -->
                      <!-- <button
                        class="cont_btn"
                        :style="
                          $i18n.locale == 'ar'
                            ? 'font-size:16px'
                            : 'font-size:13px'
                        "
                        v-for="(row, index) in values"
                        :key="index"
                        @click="changeAmount(index, row)"
                        :class="
                          amount == row && !custom_amount.length ? 'active' : ''
                        "
                      >
                        {{ row }}

                        <span class="usd" v-if="locale == 'ar'">
                          {{ currency == "KWD" ? "د.ك" : "ريال" }}
                        </span>
                        <span class="usd" v-else>
                          {{ currency == "SAR" ? "SAR" : "KWD" }}
                        </span>
                      </button> -->
                    </div>

                    <!-- <h6
                      v-if="row.allow_donate_other_amount"
                      class="text-center my-4"
                    >
                      {{ $t("app.enter_Amount") }}
                    </h6>

                    <div
                      v-if="row.allow_donate_other_amount"
                      class="donate-cart pos-rel"
                    >
                      <form class="donate-btn pos-rel">
                        <input
                          type="number"
                          min="1"
                          class="input-donat"
                          v-model="custom_amount"
                          :placeholder="$t('app.enter_amount')"
                        />
                      </form>

                      <div class="plus-minus">
                        <div
                          :style="[
                            locale == 'ar' ? { right: '0px' } : { left: '0px' },
                          ]"
                          class="cart inc"
                        >
                          <i
                            style="padding: 25px"
                            :class="[
                              locale == 'ar'
                                ? 'far fa-chevron-right'
                                : 'far fa-chevron-left',
                            ]"
                            @click="incrementCustomAmount()"
                          ></i>
                        </div>
                        <div
                          :style="[
                            locale == 'ar' ? { left: '0px' } : { right: '0px' },
                          ]"
                          class="cart dec"
                        >
                          <i
                            style="padding: 25px"
                            :class="[
                              locale == 'ar'
                                ? 'far fa-chevron-left'
                                : 'far fa-chevron-right',
                            ]"
                            @click="decrementCustomAmount()"
                          ></i>
                        </div>

                        <div class="d-flex mt-3 single-case-btns-section">
                          <button
                            class="theme_btn theme_btn_bg"
                            :style="$i18n.locale == 'en' ? 'padding:17px' : ''"
                            @click="addToCart()"
                          >
                            {{ $t("app.donate") }}
                          </button>
                        </div>
                      </div>
                    </div> -->

                    <div class="single-case-btns-section">
                      <!-- donate button in project details -->
                      <!-- <button
                        class="theme_btn theme_btn_bg w-100"
                        :style="$i18n.locale == 'en' ? 'padding:17px' : '' "
                        @click="openPopup()"
                      >
                        {{ $t("app.donate_Now") }}
                      </button> -->
                      <!-- <button
                        class="theme_btn theme_btn_bg"
                        @click="navigateToCart"
                      >
                        <i class="far fa-shopping-cart"></i>
                      </button> -->
                      <button
                        class="theme_btn theme_btn_bg w-100 mt-10 case-whatsapp"
                        @click="msgWhatsapp(row.title)"
                      >
                      {{ $t("app.contact") }}
                        <i class="fab fa-whatsapp"></i>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- <div class="widget-post">
                      <h3 class="cases-title mb-30">مشاريع متعلقة</h3>
                      <div class="post d-flex align-items-center mb-20">
                        <div class="post__thumb mr-20">
                          <img src="assets/img/cases/20.jpg" alt="" />
                        </div>
                        <div class="post__content">
                          <h5>
                            <a href="#">{{$t('app.project')}} خريجات ثانويه جمانة بنت ابي طالب</a>
                          </h5>
                          <a class="view_btn" href="#">تفاصيل المشروع</a>
                        </div>
                      </div>
                      <div class="post d-flex align-items-center mb-20">
                        <div class="post__thumb mr-20">
                          <img src="assets/img/cases/21.jpg" alt="" />
                        </div>
                        <div class="post__content">
                          <h5><a href="#">الآبار الجوفية في السودان</a></h5>
                          <a class="view_btn" href="#">تفاصيل المشروع</a>
                        </div>
                      </div>
                      <div class="post d-flex align-items-center mb-20">
                        <div class="post__thumb mr-20">
                          <img src="assets/img/cases/22.jpg" alt="" />
                        </div>
                        <div class="post__content">
                          <h5><a href="#">كسوة الشتاء</a></h5>
                          <a class="view_btn" href="#">تفاصيل المشروع</a>
                        </div>
                      </div>
                      <div class="post d-flex align-items-center mb-20">
                        <div class="post__thumb mr-20">
                          <img src="assets/img/cases/23.jpg" alt="" />
                        </div>
                        <div class="post__content">
                          <h5><a href="#">عمليات العيون في اليمن</a></h5>
                          <a class="view_btn" href="#">تفاصيل المشروع</a>
                        </div>
                      </div>
                      <div class="post d-flex align-items-center mb-20">
                        <div class="post__thumb mr-20">
                          <img src="assets/img/cases/24.jpg" alt="" />
                        </div>
                        <div class="post__content">
                          <h5>
                            <a href="#">توفير مقاعد متحركة لذوي الاحتياجات</a>
                          </h5>
                          <a class="view_btn" href="#">تفاصيل المشروع</a>
                        </div>
                      </div>
                    </div> -->
              </div>
            </div>
          </div>
        </div>

        <!-- Cart Model -->
        <div
          class="modal fade cart-popup"
          :class="locale == 'ar' ? 'rtl' : 'ltr'"
          id="cart-popup"
          style="display: none"
          tabindex="-1"
          role="dialog"
          aria-labelledby="cart-popup"
          aria-hidden="true"
        >
          <div class="modal-dialog modal-dialog-centered" role="document">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">
                  <p><br /></p>
                </h5>
                <a @click="closePopup()" aria-label="current page" class="close">
                  <span aria-hidden="true">&times;</span>
                </a>
              </div>
              <div class="modal-body cart-popup">
                <div class="row">
                  <div class="col-lg-12">
                    <div class="form-group">
                      <div class="text-center">
                        <!-- <h4 style="color: black ; line-height: 1.8;">
                          هل ترغب في إضافة مشروع أخر أم الإنتقال إلي السلة
                          للتبرع ؟
                        </h4> -->
                        <div class="donation-form-left">
                          <div
                            class="doante-select-area wow fadeInUp2 animated"
                            data-wow-delay=".1s"
                            style="padding: 20px; padding-top: 0;"
                          >
                          <h3 class="cases-title mb-30">
                            {{ $t("app.donation_values") }}
                          </h3>
                            <div class="input-donate">
                              <!-- donation options -->
                              <button
                                class="cont_btn"
                                :style="
                                  $i18n.locale == 'ar'
                                    ? 'font-size:16px'
                                    : 'font-size:13px'
                                "
                                v-for="(row, index) in values"
                                :key="index"
                                @click="changeAmount(index, row)"
                                :class="
                                  amount == row && !custom_amount.length
                                    ? 'active'
                                    : ''
                                "
                              >
                                {{ row }}

                                <span class="usd" v-if="locale == 'ar'">
                                  {{ currency == "KWD" ? "د.ك" : "ريال" }}
                                </span>
                                <span class="usd" v-else>
                                  {{ currency == "SAR" ? "SAR" : "KWD" }}
                                </span>
                              </button>
                            </div>

                            <h6
                              v-if="row.allow_donate_other_amount"
                              class="text-center my-4"
                            >
                              {{ $t("app.enter_Amount") }}
                            </h6>

                            <div
                              v-if="row.allow_donate_other_amount"
                              class="donate-cart pos-rel"
                            >
                              <form class="donate-btn pos-rel">
                                <input
                                  type="number"
                                  min="1"
                                  class="input-donat"
                                  v-model="custom_amount"
                                  :placeholder="$t('app.enter_amount')"
                                />
                              </form>

                              <div class="plus-minus">
                                <div
                                  :style="[
                                    locale == 'ar'
                                      ? { right: '0px' }
                                      : { left: '0px' },
                                  ]"
                                  class="cart inc"
                                >
                                  <i
                                    style="padding: 25px"
                                    :class="[
                                      locale == 'ar'
                                        ? 'far fa-chevron-right'
                                        : 'far fa-chevron-left',
                                    ]"
                                    @click="incrementCustomAmount()"
                                  ></i>
                                </div>
                                <div
                                  :style="[
                                    locale == 'ar'
                                      ? { left: '0px' }
                                      : { right: '0px' },
                                  ]"
                                  class="cart dec"
                                >
                                  <i
                                    style="padding: 25px"
                                    :class="[
                                      locale == 'ar'
                                        ? 'far fa-chevron-left'
                                        : 'far fa-chevron-right',
                                    ]"
                                    @click="decrementCustomAmount()"
                                  ></i>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            class="donar-information donation-form white-bg mb-10 wow fadeInUp2 animated"
                            data-wow-delay=".1s"
                          >
                            <div class="section-title text-left mb-50">
                              <h2
                                :style="
                                  $i18n.locale == 'en'
                                    ? 'text-align:left !important'
                                    : ''
                                "
                              >
                                {{ $t("cart.payment_method") }}
                              </h2>
                            </div>

                            <!-- payment methods -->
                            <div class="cc-selector">
                              <input
                                id="knet"
                                type="radio"
                                value="1"
                                :checked="payment_method == 1 ? true : false"
                                @change="pamyentMethod(1)"
                              />
                              <label class="payment-item" for="knet">
                                <img
                                  src="/assets/img/icon/knet.png"
                                  width="50px"
                                  loading="lazy"
                                />
                              </label>

                              <input
                                id="visa"
                                type="radio"
                                value="2"
                                :checked="payment_method == 2 ? true : false"
                                @change="pamyentMethod(2)"
                              />
                              <label class="payment-item" for="visa">
                                <img
                                  src="/assets/img/icon/visa.png"
                                  width="50px"
                                  loading="lazy"
                                />
                              </label>

                              <input
                                id="uaecc"
                                type="radio"
                                value="8"
                                :checked="payment_method == 8 ? true : false"
                                @change="pamyentMethod(8)"
                              />
                              <label class="payment-item" for="uaecc">
                                <img
                                  src="/assets/img/icon/uaecc.png"
                                  width="50px"
                                  loading="lazy"
                                />
                              </label>

                              <!-- <input
                    id="np"
                    type="radio"
                    value="9"
                    :checked="payment_method == 9 ? true : false"
                    @change="pamyentMethod(9)"
                  />
                  <label class="payment-item" for="np">
                    <img src="/assets/img/icon/np.png" width="50px" />
                  </label> -->
                            </div>
                          </div>

                          <div
                            class="donar-information donation-form white-bg wow fadeInUp2 animated"
                            data-wow-delay=".1s"
                          >
                            <div class="section-title text-left mb-50">
                              <h2
                                :style="
                                  $i18n.locale == 'en'
                                    ? 'text-align:left !important'
                                    : ''
                                "
                              >
                                {{ $t("cart.donation_info") }}
                              </h2>
                            </div>
                            <ul
                              class="nav nav-tabs mb-15"
                              id="myTab"
                              role="tablist"
                            >
                              <li class="nav-item">
                                <a
                                  class="nav-link active"
                                  id="home-tab"
                                  data-toggle="tab"
                                  href="#home"
                                  role="tab"
                                  aria-controls="home"
                                  aria-selected="true"
                                  >{{ $t("cart.donation_info") }}</a
                                >
                              </li>
                              <li class="nav-item">
                                <a
                                  class="nav-link"
                                  id="profile-tab"
                                  data-toggle="tab"
                                  href="#profile"
                                  role="tab"
                                  aria-controls="profile"
                                  aria-selected="false"
                                  >{{ $t("cart.good_man") }}</a
                                >
                              </li>
                            </ul>
                            <div class="tab-content" id="myTabContent">
                              <div
                                class="tab-pane fade show active"
                                id="home"
                                role="tabpanel"
                                aria-labelledby="home-tab"
                              >
                                <div class="row payment-inner">
                                  <form action="#">
                                    <div class="row">
                                      <div class="col-xl-12">
                                        <div class="input-area mb-30">
                                          <input
                                            type="text"
                                            class="form-control"
                                            v-model="row.name"
                                            :placeholder="$t('contact.name')"
                                          />
                                        </div>
                                      </div>
                                      <div class="col-xl-12">
                                        <!-- <div class="input-area mb-30">
                              <input
                                type="text"
                                class="form-control"
                                v-model="row.mobile"
                                :placeholder="$t('contact.mobile')"
                                required
                              />
                            </div> -->
                                        <div class="input-area mb-30">
                                          <vue-tel-input
                                            class="form-control"
                                            v-model="row.mobile"
                                            :placeholder="$t('contact.mobile')"
                                            :defaultCountry="'KW'"
                                            v-on:country-changed="
                                              countryChanged
                                            "
                                            style="
                                  direction: ltr !important;
                                  text-align: left !important;
                                "
                                            required
                                            maxlength="14"
                                            min="4"
                                          >
                                          </vue-tel-input>
                                        </div>
                                      </div>
                                      <div class="col-xl-12">
                                        <div class="input-area mb-30">
                                          <input
                                            type="text"
                                            class="form-control"
                                            v-model="row.email"
                                            :placeholder="$t('contact.email')"
                                          />
                                        </div>
                                      </div>
                                      <div class="col-xl-12">
                                        <div class="input-area mb-30">
                                          <input
                                            type="text"
                                            class="form-control"
                                            v-model="row.notes"
                                            :placeholder="$t('contact.notes')"
                                          />
                                        </div>
                                      </div>
                                      <!-- <div class="col-xl-6"> -->
                                      <!-- <div class="input-area mb-30">
                                <input
                                  type="text"
                                  class="form-control"
                                  placeholder="البلد"
                                />
                              </div> -->
                                      <!-- </div> -->
                                      <div class="col">
                                        <div class="input-area mb-30">
                                          <input id="invoice" type="checkbox" />
                                          <label class="mx-1" for="invoice">
                                            {{ $t("cart.want_email") }}
                                          </label>
                                        </div>
                                      </div>
                                    </div>
                                  </form>
                                </div>
                              </div>
                              <div
                                class="tab-pane fade"
                                id="profile"
                                role="tabpanel"
                                aria-labelledby="profile-tab"
                              >
                                <p>
                                  {{ $t("cart.good_man_detail") }}
                                </p>
                                <div class="col-xl-12">
                                  <!-- <div class="input-area mb-30">
                    <input
                      type="phone"
                      class="form-control"
                      v-model="row.mobile"
                      :placeholder="$t('contact.mobile')"
                      required
                      max="14"
                      min="4"
                    />
                  </div> -->
                                  <div class="input-area mb-30">
                                    <vue-tel-input
                                      class="form-control"
                                      v-model="row.mobile"
                                      :placeholder="$t('contact.mobile')"
                                      :defaultCountry="'KW'"
                                      v-on:country-changed="countryChanged"
                                      style="
                            direction: ltr !important;
                            text-align: left !important;
                          "
                                    >
                                    </vue-tel-input>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div class="payment-inner mt-4">
                              <button
                                class="theme_btn theme_btn_bg"
                                @click="submit()"
                              >
                                {{ $t("cart.go_to_payment") }}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <!-- <div class="modal-footer">
                <div class="col-6 ">
                  <button
                    @click="navigateToCart()"
                    class="theme_btn theme_btn_bg text-center"
                    style="padding: 20px 30px !important; border: 0;"
                  >
                    الإنتقال للسلة للتبرع
                  </button>
                </div>
                <div class="col-6 ">
                  <a
                    href="/"
                    class="theme_btn theme_btn_bg case-whatsapp"
                    style="padding: 20px 30px !important; border: 0;"
                    >إضافة مشروع أخر
                  </a>
                </div>
              </div> -->
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import carousel from "vue-owl-carousel2";
import iziToast from "izitoast";
import { VueTelInput } from "vue-tel-input";
export default {
  name: "List",
  components: {
    carousel,
    Banner: () => import("@/components/Banner.vue"),
    VueTelInput,
  },
  data() {
    return {
      //
      item: {
        image: {
          url: "/assets/img/bg/12.jpg",
        },
        en: {
          title: "Orphans",
        },
        ar: {
          title: "المشاريع",
        },
      },
      items: [],
      refs: "pages",

      //
      auth: {
        access_token: "",
      },
      locale: "ar",

      row: "",
      row: {
        is_anonymous: 0,
        name: "",
        mobile: "",
        send_email: 0,
        email_address: "",
        is_paid: 0,
        payment_method: 1,
        notes: "",
        ccode: "",
      },
      pgLoading: true,

      magnific_popup: false,
      video_url: "",
      tab_item: 1,
      galleries: [],

      sadkaaOrZakaa: 0,

      amount_id: 1,
      amount: "",
      custom_amount: "",

      share: "",
      type: "",

      current_url: window.location.origin + this.$route.path,

      whatsNumber: window.whatsNumber,

      video: "https://www.youtube.com/watch?v=3H-PmCiL0bE",

      info: "",

      payment_method: 1,

      type_id: 0,

      types: [],
      values: [],

      btnLoading: false,
      currency: "KWD",

      paymentStatus: 1,
    };
  },
  mounted() {
    // Track donation with Facebook Pixel
    if (window.fbq) {
      fbq("track", "Donate");
    }

    // Track donation with Twitter Pixel
    if (window.twq) {
      twq("track", "Donate");
    }
    
  },
  // head: {
  //     title: {
  //         inner: 'It will be a pleasure'
  //     },
  // },

  // metaInfo() {
  //   return {
  //     title: this.row.title,
  //     meta: [
  //       {
  //         name: "description",
  //         content: this.row.title,
  //       },
  //       {
  //         name: "keywords",
  //         content: this.row.title,
  //       },
  //       {
  //         name: "title",
  //         content: this.row.title,
  //       },
  //       {
  //         hid: `og-title`,
  //         property: "og:title",
  //         content: this.row.title,
  //       },
  //       {
  //         hid: `og-description`,
  //         property: "og:description",
  //         content: this.row.title,
  //       },
  //       {
  //         hid: `og-image`,
  //         property: "og:image",
  //         content: this.row.image ? this.row.image.url : "",
  //       },
  //       {
  //         hid: `og-url`,
  //         property: "og:url",
  //         content: "https://hrskw.org.kw/projects/" + this.row.slug,
  //       },
  //     ],
  //   };
  // },
  watch: {
    "$route.params.slug"() {
      this.fetchData();
    },
  },
  created() {
    //

    if (localStorage.getItem("access_token")) {
      this.auth.access_token = localStorage.getItem("access_token");
    }
    if (localStorage.getItem("locale")) {
      this.locale = localStorage.getItem("locale");
    }

    if (this.$route.query.share) {
      this.share = this.$route.query.share;
    }
    if (this.$route.query.type) {
      this.type = this.$route.query.type;
    }

    this.fetchData();
    this.fetchPayment();
  },
  methods: {
    getTitleSeo() {
      let lang = this.$i18n.locale;
      let meta = this.row.meta;

      let data = meta
        ? lang == "ar"
          ? meta.ar.meta_title
          : meta.en.meta_title
        : "projects";
      return data;
    },

    getDescSeo() {
      let lang = this.$i18n.locale;
      let meta = this.row.meta;
      let data = meta
        ? lang == "ar"
          ? meta.ar.meta_description
          : meta.en.meta_description
        : "meta_description";
      return data;
    },
    getKeywordsSeo() {
      let lang = this.$i18n.locale;
      let meta = this.row.meta;
      let data = meta
        ? lang == "ar"
          ? meta.ar.meta_keywords
          : meta.en.meta_keywords
        : "meta_keywords";
      return data;
    },

    fetchPayment() {
      const options = {
        url: window.baseURL + "/settings/26",
        method: "GET",
      };

      this.$axios(options)
        .then((res) => {
          this.paymentStatus = res.data.status;
        })
        .catch(() => {
          this.paymentStatus = 0;
        })
        .finally(() => {});
    },
    msgWhatsapp(msg) {
      window.open(window.whatsAppNo + msg, "_blank");
    },

    async navigateToHome() {
      await this.$router.push({ name: "home" });
    },
    async navigateToCart() {
      await this.$router.push({ name: "carts" });
      window.location.reload();
    },

    sliderBgImage() {
      return this.row.image
        ? `url( ${this.row.image.url} )`
        : `url(/assets/img/logo/logo.svg)`;
    },
    sliderGalleries(index) {
      //console.log('test',this.galleries );
      return this.galleries[index]
        ? `url( ${this.galleries[index].image_url} )`
        : `url(/assets/img/logo/logo.svg)`;
    },
    //
    fetchData() {
      window.scrollTo(0, 0);
      this.values = [];
      this.pgLoading = true;
      this.axios.defaults.headers.common = {
        "X-Requested-With": "XMLHttpRequest", // security to prevent CSRF attacks
        Authorization: `Bearer ` + this.auth.access_token,
      };
      const options = {
        url: window.baseURL + "/projects/" + this.$route.params.slug,
        method: "GET",
        data: {},
        params: {
          locale: this.locale,
          share: this.share,
          type: this.type,
        },
      };
      this.$axios(options)
        .then((res) => {
          this.pgLoading = false;
          this.row = res.data.row;

          this.amount = res.data.row.donation_option1;
          this.galleries = res.data.row.galleries;
          this.video = this.row.videos[0]
            ? this.row.videos[0].video_url
            : this.video;

          //this.fetchDonationsValues();
          if (res.data.row.donation_option1) {
            this.values.push(res.data.row.donation_option1);
          }
          if (res.data.row.donation_option2) {
            this.values.push(res.data.row.donation_option2);
          }
          if (res.data.row.donation_option3) {
            this.values.push(res.data.row.donation_option3);
          }
          if (res.data.row.donation_option4) {
            this.values.push(res.data.row.donation_option4);
          }
          if (res.data.row.donation_option5) {
            this.values.push(res.data.row.donation_option5);
          }

          this.loadSliderJS();
          //this.updateMeta();
        })
        .catch(() => {
          this.$router.push({
            name: "404",
          });
        })
        .finally(() => {});
    },

    updateMeta() {
      document.title = this.row.title;
      document.head.querySelector("meta[name=title]").content = this.row.title;
      document.head.querySelector(
        "meta[name=description]"
      ).content = this.row.title;
      document.head.querySelector(
        "meta[name=keywords]"
      ).content = this.row.title;
      document.head.querySelector(
        "meta[name=ogtitle]"
      ).content = this.row.title;
      document.head.querySelector(
        "meta[name=ogdescription]"
      ).content = this.row.title;
    },

    // fetchDonationsValues() {
    //   this.pgLoading = true;
    //   this.axios.defaults.headers.common = {
    //     "X-Requested-With": "XMLHttpRequest", // security to prevent CSRF attacks
    //   };
    //   const options = {
    //     url: window.baseURL + "/donations/values",
    //     method: "GET",
    //     data: {},
    //     params: {
    //       locale: this.locale,
    //     },
    //   };
    //   this.$axios(options)
    //     .then((res) => {
    //       //this.pgLoading = false;
    //       this.values = res.data.rows;
    //       this.amount_id = res.data.rows[0].id;
    //       this.amount = res.data.rows[0].amount;

    //       this.fetchDonationsTypes();
    //     })
    //     .catch(() => {})
    //     .finally(() => {});
    // },

    fetchDonationsTypes() {
      this.pgLoading = true;
      this.axios.defaults.headers.common = {
        "X-Requested-With": "XMLHttpRequest", // security to prevent CSRF attacks
      };
      const options = {
        url: window.baseURL + "/donations/types",
        method: "GET",
        data: {},
        params: {
          locale: this.locale,
          currency: this.currency,
        },
      };
      this.$axios(options)
        .then((res) => {
          this.pgLoading = false;
          this.types = res.data.rows;
          this.type_id = res.data.rows[0].id;
        })
        .catch(() => {})
        .finally(() => {});
    },

    pamyentMethod(id) {
      this.payment_method = id;
    },

    submit() {
      // condition mobile required in regular donor
      // document.getElementById("home-tab").classList.contains("active")
      if (this.row.mobile == "") {
        this.btnLoading = false;

        return iziToast.warning({
          icon: "ti-alert",
          title: "",
          message: this.$t("app.error_phone_required"),
        });
      }
      this.btnLoading = true;
      this.axios.defaults.headers.common = {
        "X-Requested-With": "XMLHttpRequest", // security to prevent CSRF attacks
        Authorization: `Bearer ` + this.auth.access_token,
      };
      let amount_total = this.amount;
      if (Number(this.custom_amount) >= 1) {
        amount_total = this.custom_amount;
      } else {
        // amount_total = 1;
      }
      const options = {
        url: window.baseURL + "/donations",
        method: "POST",
        data: {
          is_anonymous: this.row.is_anonymous,
          name: this.row.name,
          mobile: this.row.mobile,
          ccode: this.row.ccode,
          send_email: this.row.send_email,
          email_address: this.row.email_address,
          is_paid: this.row.is_paid,
          payment_method: this.payment_method,
          total: amount_total,
          itemName: this.row.itemName,
          currency: "KWD",
          notes: this.row.notes,

          model_id: this.row.id,
          model_type: "projects",
          type_id: this.type_id,
          share: this.share,
          type: this.type,
        },
      };

      // fbq('track', 'Donate', options.data);
      if (typeof fbq === "function") {
        fbq("track", "Donate", options.data);
      } else if (typeof twq === "function") {
        twq("track", "Donate", options.data);
      } else {
        console.warn("No tracking pixel (fbq or twq) is available.");
      }

      this.$axios(options)
        .then((res) => {
          this.btnLoading = false;
          // go to payment
          if (res.data.link) {
            //window.open(res.data.link,'_blank');
            window.open(res.data.link,'_self');
            // this.href = res.data.link;
            // this.openPopup();
            // var w = window.open();
            // if( w ) {
            //   w.close();
            //   console.log('working...');
            // } else {
            //   console.log('not working...');
            // }
            //w
          } else {
            iziToast.warning({
              icon: "ti-alert",
              title: "",
              message: res.response
                ? this.$t("app.error_contact_us")
                : "" + res,
            });
          }
          // iziToast.success({
          //   icon: 'ti-check',
          //   title: '',
          //   message: 'Donation Submit Successfully',
          // });
          //this.fetchCarts();
        })
        .catch((err) => {
          this.btnLoading = false;

          iziToast.warning({
            icon: "ti-alert",
            title: "",
            message: err.response ? this.$t("app.error_contact_us") : "" + err,
          });
        });
    },
    countryChanged(country) {
      this.row.ccode = country.dialCode;
    },

    changeCheck1() {
      if (this.row.is_anonymous == 1) {
        this.row.is_anonymous = 0;
      } else {
        this.row.is_anonymous = 1;
      }
    },

    changeCheck2() {
      if (this.row.send_email == 1) {
        this.row.send_email = 0;
      } else {
        this.row.send_email = 1;
      }
    },

    openVideo: function(path) {
      this.magnific_popup = true;
      this.video_url = path;
    },

    closeMagnific: function() {
      this.magnific_popup = false;
      this.video_url = "";
    },

    openTab: function(id) {
      this.tab_item = id;
    },

    loadSliderJS() {
      let recaptchaScript1 = document.createElement("script");
      let recaptchaScript2 = document.createElement("script");

      recaptchaScript1.setAttribute(
        "src",
        "https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.js"
      );
      recaptchaScript2.setAttribute(
        "src",
        "/assets/js/project-slider-script.js"
      );

      document.body.appendChild(recaptchaScript1);
      document.body.appendChild(recaptchaScript2);
    },

    incrementCustomAmount() {
      this.custom_amount = parseInt(this.custom_amount) + 1;
    },

    decrementCustomAmount() {
      if (this.custom_amount > 1) {
        this.custom_amount = parseInt(this.custom_amount) - 1;
      }
    },
    openPopup() {
      let app = document.querySelectorAll("#cart-popup");
      let appx = app[app.length - 1];
      appx.classList.add("show");
      appx.style.display = "block";

      let body = document.querySelectorAll("body");
      let bodyx = body[body.length - 1];
      bodyx.classList.add("modal-open");

      let div = document.createElement("div");
      div.classList.add("modal-backdrop", "fade", "show");
      bodyx.appendChild(div);
    },

    closePopup() {
  let app = document.querySelectorAll("#cart-popup");
  let appx = app[app.length - 1];
  appx.classList.remove("show");
  appx.style.display = "";

  let body = document.querySelectorAll("body");
  let bodyx = body[body.length - 1];
  bodyx.classList.remove("modal-open");

  // Remove all modal backdrops
  const backdrops = document.querySelectorAll("div.modal-backdrop");
  backdrops.forEach((backdrop) => {
    bodyx.removeChild(backdrop);
  });
},

    addToCart() {
      // paymentStatus
      if (this.paymentStatus == 0) {
        iziToast.warning({
          icon: "ti-alert",
          title: "",
          message: this.$t("app.payment_status_error"),
        });
        return false;
      }
      this.btnLoading = true;
      this.axios.defaults.headers.common = {
        "X-Requested-With": "XMLHttpRequest", // security to prevent CSRF attacks
        Authorization: `Bearer ` + this.auth.access_token,
      };
      let amount_total = this.amount;
      if (Number(this.custom_amount) >= 1) {
        amount_total = this.custom_amount;
      } else {
        // amount_total = 1;
      }
      const options = {
        url: window.baseURL + "/carts",
        method: "POST",
        data: {
          model_id: this.row.id,
          model_type: "projects",
          type_id: this.type_id,
          amount: amount_total,
          share: this.share,
          type: this.type,
        },
        params: {},
      };
      this.$axios(options)
        .then(async () => {
          this.btnLoading = false;
          iziToast.success({
            icon: "ti-check",
            title: "",
            message: this.$t("app.add_msg"),
          });
          this.openPopup();
          // this.$router.push({ name: "carts" });
          // window.location.reload()
        })
        .catch((err) => {
          this.btnLoading = false;
          if (err.response && err.response.status == 401) {
            this.removeLocalStorage();
            this.$router.push({ name: "login" });
          } else {
            iziToast.warning({
              icon: "ti-alert",
              title: "",
              message: err.response ? err.response.data.message : "" + err,
            });
            this.openPopup();
          }
        })
        .finally(() => {});
    },

    removeLocalStorage() {
      localStorage.removeItem("access_token");
      localStorage.removeItem("user_image");
      localStorage.removeItem("first_name");
      localStorage.removeItem("last_name");
      localStorage.removeItem("user_id");
      localStorage.removeItem("email");
      localStorage.removeItem("id_number");
    },

    showLoading(proid) {
      let btn = document.querySelectorAll("a#btnDonate_" + proid);
      let app = btn[btn.length - 1];
      app.classList.add("hidden");

      let loading = document.querySelectorAll("a#btnLoading_" + proid);
      let app2 = loading[loading.length - 1];
      app2.classList.remove("hidden");
    },

    hideLoading(proid) {
      let btn = document.querySelectorAll("a#btnDonate_" + proid);
      let app = btn[btn.length - 1];
      app.classList.remove("hidden");

      let loading = document.querySelectorAll("a#btnLoading_" + proid);
      let app2 = loading[loading.length - 1];
      app2.classList.add("hidden");
    },

    successLoading(proid) {
      let btn = document.querySelectorAll("a#btnDonate_" + proid);
      let app = btn[btn.length - 1];
      app.classList.add("hidden");

      let loading = document.querySelectorAll("a#btnLoading_" + proid);
      let app2 = loading[loading.length - 1];
      app2.classList.add("hidden");

      let success = document.querySelectorAll("a#btnSuccess_" + proid);
      let app3 = success[success.length - 1];
      app3.classList.remove("hidden");
    },

    changeType: function(id) {
      this.type_id = id;
    },

    changeAmount: function(id, amount) {
      this.amount = amount;
      //this.amount_id = id;
      this.custom_amount = "";
    },

    changeTSOrZ: function(id) {
      this.sadkaaOrZakaa = id;
    },

    addToShares(proid) {
      this.$axios.defaults.headers.common = {
        "X-Requested-With": "XMLHttpRequest", // security to prevent CSRF attacks
        Authorization: `Bearer ${this.auth.access_token}`,
      };
      const options = {
        url: window.baseURL + "/shares",
        method: "POST",
        data: {
          decrypt_model_id: proid,
          model: "projects",
          user_id: true,
          status: true,
        },
        params: {},
      };
      console.log(`Bearer ` + this.auth.access_token);
      console.log(options);
      this.$axios(options)
        .then(() => {
          iziToast.success({
            icon: "ti-check",
            title: "",
            message: this.$t("app.share_msg"),
          });
        })
        .catch((err) => {
          if (err.response && err.response.status == 401) {
            console.log(err.response.message);
            this.removeLocalStorage();
            this.$router.push({ name: "login" });
          } else {
            iziToast.warning({
              icon: "ti-alert",
              title: "",
              message: this.$t("app.share_msg_failed"),
            });
          }
        })
        .finally(() => {});
    },

    // This can also prevent copy + paste invalid character
    // filterInput(e){
    //   e.target.value = e.target.value.replace(/[^0-9]+/g, '');
    // },

    copyUrl() {
      var dummy = document.createElement("textarea");
      document.body.appendChild(dummy);
      dummy.value = this.current_url;
      dummy.select();
      const msg = document.execCommand("copy");
      document.body.removeChild(dummy);
      if (msg) {
        iziToast.success({
          icon: "ti-check",
          title: "",
          message: "تم إنشاء رابط مشاركة بنجاح",
        });
      }
    },
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
// <style src="vue-tel-input/dist/vue-tel-input.css"></style>;
<style scoped>
.btn-size {
  cursor: pointer;
  height: 50px;
}
.vue-tel-input {
  height: 50px;
}
.vue-tel-input .vti__dropdown {
  width: 70px !important;
}
.vue-tel-input .vti__dropdown-arrow {
  width: 50px !important;
  margin-top: -10px !important;
  position: static !important;
}
.vti__dropdown-list,
.vti__dropdown-list.below {
  z-index: 1000 !important;
}
.donation-form {
  padding: 20px !important;
}
</style>
