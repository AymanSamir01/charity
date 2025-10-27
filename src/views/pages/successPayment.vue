<template>
  <div class="">
    <section class="avater-section" :class="locale == 'ar' ? 'rtl' : 'ltr'">
      <div class="container">
        <div class="row">
          <div class="col-md-12 text-center">
            <div class="box-avater" style="margin-top:-50px">
              <br /><br /><br />
              <img
                alt="success"
                class="img-error"
                src="/assets/img/checked.svg"
                style="width:150px"
                loading="lazy"
              />
              <h6 class="sucess-text" style="font-size:30px">
                <br />
                شكراً لتبرعك
              </h6>
              <p><br /></p>

              <div class="col-md-12">
                <div class="table-responsive">
                  <table
                    class="table table-striped"
                    style="border:1px solid #ddd"
                  >
                    <tr style="background:#eee">
                      <th>جهه التبرع</th>
                      <th>{{ row.data[0].proNameOrType }}</th>
                    </tr>
                    <tr>
                      <th>رقم الطلب</th>
                      <th>حالة العملية</th>
                    </tr>
                    <tr style="background:#eee">
                      <td>{{ row.invoice_id }}</td>
                      <td>{{ row.donation_status }}</td>
                    </tr>

                    <tr>
                      <td>المبلغ</td>
                      <td>تاريخ الإرسال</td>
                    </tr>
                    <tr style="background:#eee">
                      <td style="direction:ltr">
                        {{ row.amount }} {{ row.currency }}
                      </td>
                      <td>{{ row.date }}</td>
                    </tr>

                    <tr>
                      <td>رقم المرجع</td>
                      <td>طريقة الدفع</td>
                    </tr>
                    <tr style="background:#eee">
                      <td>{{ row.invoiceKey }}</td>
                      <td>
                        <span v-if="row.payment_method == 1">KNET</span>
                        <span v-if="row.payment_method == 8"
                          >Debit Cards UAE</span
                        >
                        <span v-if="row.payment_method == 9"
                          >Qatar Debit Card</span
                        >
                        <span v-if="row.payment_method == 2"
                          >VISA / MASTER</span
                        >
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
              <br /><br />
              <div class="about-btn">
                <router-link
                  :to="{ name: 'home' }"
                  class="default-btn theme_btn theme_btn_bg"
                >
                  <i class="flaticon-right"></i>
                  الرجوع الي الصفحة الرئيسية
                  <span></span>
                </router-link>
              </div>
              <br /><br />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "successPayment",
  data() {
    return {
      //
      auth: {
        access_token: "",
      },
      locale: "ar",
      pgLoading: true,
      hash: "",
      row: "",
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
  created() {
    //
    if (localStorage.getItem("access_token")) {
      this.auth.access_token = localStorage.getItem("access_token");
    }
    if (localStorage.getItem("locale")) {
      this.locale = localStorage.getItem("locale");
    }

    if (this.$route.query.hash) {
      this.hash = this.$route.query.hash;
    } else {
      //this.$router.push({ name: 'home' });
    }

    this.fetchData();
  },
  methods: {
    //
    fetchData() {
      this.pgLoading = true;
      this.axios.defaults.headers.common = {
        "X-Requested-With": "XMLHttpRequest", // security to prevent CSRF attacks
        Authorization: `Bearer ` + this.auth.access_token,
      };
      const options = {
        url: window.baseURL + "/donations/payment",
        method: "GET",
        data: {},
        params: {
          hash: this.hash,
        },
      };
      this.$axios(options)
        .then((res) => {

        //   fbq("track", "Donate", res.data.data);
        if (typeof fbq === "function") {
            fbq("track", "Donate", res.data.data);
          } else if (typeof twq === "function") {
            twq("track", "Donate", res.data.data);
          } else {
            console.warn("No tracking pixel (fbq or twq) is available.");
          }

          this.row = res.data.data;
          window.location.reload();
        })
        .catch(() => {
          //this.$router.push({ name: 'home' });
        })
        .finally(() => {});
    },
  },
};
</script>

<style scoped=""></style>
