<template>
    <div v-if="pgLoading" class="loadingLogo">
    <img src="/assets/img/logo/charity-logo.png" alt="children's heart logo" />
  </div>
  <div v-else class="">
    <section
      class="donation-area pos-rel pt-100 grey-bg2 pb-50"
      style="background-image: url(assets/img/shape/01.png)"
    >
      <div class="container">
        <div class="row align-items-center">
          <div class="col-xl-6 col-lg-6 col-md-12">
            <div class="donation-wrapper">
              <div
                v-if="pgLoading"
                class="webkit-animation webkit-100-260"
              ></div>
              <div
                v-if="!pgLoading"
                class="section-title white-title text-left mb-40 wow fadeInUp2 animated"
                data-wow-delay=".1s"
              >
                <h6>
                  <span :style="[locale == 'en' ? { left: 'auto' } : {}]">
                    <i class="fas fa-hand-holding-seedling"></i> </span
                  >&nbsp;{{ info.title }}
                </h6>
                <p v-html="info.body"></p>
              </div>
            </div>
          </div>

          <div class="col-xl-6 col-lg-6 col-md-12">
            <div class="donation-form-left">
              <div
                class="doante-select-area donate-select-area-04 mb-30 white-bg wow fadeInUp2 animated"
                data-wow-delay=".1s"
              >
                <div class="section-title text-left mb-45">
                  <h6>
                    <span :style="[locale == 'en' ? { left: 'auto' } : {}]"
                      ><i
                        class="fas fa-hand-holding-seedling fa-flip-horizontal"
                      ></i
                    ></span>
                    &nbsp;{{ info.title }}
                  </h6>
                  <h3>{{ $t("app.donation_values_types") }}</h3>
                </div>
                <div class="select-area mb-10">
                  <select name="fund" id="fund" style="display: none">
                    <option value="Select Fund">
                      {{ $t("app.donation_types") }}
                    </option>

                    <option
                      v-for="(row, index) in types"
                      :key="index"
                      :value="row.name"
                    >
                      {{ row.name }}
                    </option>
                  </select>

                  <div class="nice-select" tabindex="0">
                    <span class="current">{{ $t("app.donation_types") }} </span>
                    <ul class="list">
                      <li data-value="Select Fund" class="option selected">
                        {{ $t("app.donation_types") }}
                      </li>
                      <li
                        class="option"
                        v-for="(row, index) in types"
                        :key="index"
                        @click="changeType(row.id)"
                        :data-value="row.name"
                      >
                        {{ row.name }}
                      </li>
                    </ul>
                  </div>
                </div>

                <div class="donate-cart pos-rel mb-10">
                  <form class="donate-btn pos-rel" action="">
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
                  </div>
                </div>
                <div
                  class="input-donate mb-10"
                  v-if="!custom_amount.length"
                  style="flex-wrap: wrap"
                >
                  <button
                    :style="
                      $i18n.locale == 'ar' ? 'font-size:16px' : 'font-size:13px'
                    "
                    class="cont_btn"
                    v-for="(row, index) in values"
                    :key="index"
                    @click="changeAmount(row.id, row.amount)"
                    :class="
                      amount_id == row.id && !custom_amount.length
                        ? 'active mb-3'
                        : 'mb-3'
                    "
                  >
                    {{ row.amount }}

                    <span class="usd" v-if="locale == 'ar'">
                      {{ currency == "KWD" ? "د.ك" : "ريال" }}
                    </span>
                    <span class="usd" v-else>
                      {{ currency == "SAR" ? "SAR" : "KWD" }}
                    </span>
                  </button>
                </div>
                <button
                  class="theme_btn theme_btn_bg mt-4"
                  @click="addToCart()"
                >
                  {{ $t("app.donate") }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import iziToast from "izitoast";

export default {
  name: "Donation",
  components: {},
  data() {
    return {
      //
      auth: {
        access_token: "",
      },
      //
      pgLoading: true,
      info: "",

      type_id: 0,
      amount_id: 1,
      amount: "",
      custom_amount: "",

      types: [],
      values: [],

      locale: "ar",
      currency: "KWD",
 
      paymentStatus: 1,

    };
  },
  mounted() {
    // Track donation with Facebook Pixel
    if (window.fbq) {
      fbq('track', 'Donate');
    }

    // Track donation with Twitter Pixel
    if (window.twq) {
      twq('track', 'Donate');
    }
  },
  created() {
    //
    if (localStorage.getItem("access_token")) {
      this.auth.access_token = localStorage.getItem("access_token");
    }
    if (localStorage.getItem("locale")) {
      this.locale = localStorage.getItem("locale");
    }
    if (localStorage.getItem("currency")) {
      this.currency = localStorage.getItem("currency");
    }
    this.fetchData();
      this.fetchPayment();
  },
  methods: {
    fetchPayment(){
      const options = {
        url: window.baseURL + "/settings/26",
        method: "GET",};

        this.$axios(options)
        .then((res) => {
           this.paymentStatus = res.data.status;
        })
        .catch(() => {
           this.paymentStatus = 0;
        })
        .finally(() => {});
    },
    //
    fetchData() {
      this.pgLoading = true;
      this.axios.defaults.headers.common = {
        "X-Requested-With": "XMLHttpRequest", // security to prevent CSRF attacks
      };
      const options = {
        url: window.baseURL + "/settings/1",
        method: "GET",
        data: {},
        params: {
          locale: this.locale,
        },
      };
      this.$axios(options)
        .then((res) => {
          //this.pgLoading = false;
          this.info = res.data.info;
          this.fetchDonationsValues();
        })
        .catch(() => {})
        .finally(() => {});
    },

    fetchDonationsValues() {
      this.pgLoading = true;
      this.axios.defaults.headers.common = {
        "X-Requested-With": "XMLHttpRequest", // security to prevent CSRF attacks
      };
      const options = {
        url: window.baseURL + "/donations/values",
        method: "GET",
        data: {},
        params: {
          locale: this.locale,
        },
      };
      this.$axios(options)
        .then((res) => {
          //this.pgLoading = false;
          this.values = res.data.rows;
          this.amount_id = res.data.rows[0].id;
          this.amount = res.data.rows[0].amount;

          this.fetchDonationsTypes();
        })
        .catch(() => {})
        .finally(() => {});
    },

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

    incrementCustomAmount() {
      this.custom_amount = parseInt(this.custom_amount) + 1;
    },

    decrementCustomAmount() {
      if (this.custom_amount > 1) {
        this.custom_amount = parseInt(this.custom_amount) - 1;
      }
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
    amount_total = 1;
  }
  const options = {
    url: window.baseURL + "/carts",
    method: "POST",
    data: {
      model_id: "",
      model_type: "",
      type_id: this.type_id,
      amount: Number(amount_total) >= 1 ? amount_total : 1,
    },
    params: {},
  };
  this.$axios(options)
    .then(() => {
      this.btnLoading = false;
      iziToast.success({
        icon: "ti-check",
        title: "",
        message: this.$t("app.add_msg"),
      });
      if (Number(this.custom_amount) >= 1 && amount_total >= 1) { // Check both conditions
        this.$router.push({ name: "carts" });
      }
      window.scrollTo(0, 0);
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
          message: err.response ? this.$t("app.add_fail") : "" + err,
        });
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

    changeAmount: function (id, amount) {
      this.amount = amount;
      this.amount_id = id;
      this.custom_amount = "";
    },

    changeType: function (id) {
      this.type_id = id;
    },
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.donation-area::before {
  opacity: 0.04;
}
</style>
