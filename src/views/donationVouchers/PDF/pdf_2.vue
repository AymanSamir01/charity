<template>

  <section id="greating-card-container">
    <div class="greating-card">
      <div class="meta">
        <img class="greating-typo" src='/assets/img/donation-voucher/greating.png' loading="lazy" />
        <h5>إلي / {{ info.to_name }}</h5>
        <p>لعظم قدرك عندي و محبتي لك أهديك سهما في مشروع</p>
        <h2>الصدقة الجارية</h2>
        <p>التابع لجمعية الإغاثة الإنسانية لتكون صدقة و بركة لك بالدنيا و الاّخرة</p>
        <h5>من / {{ info.from_name }}</h5>
      </div>
    </div>
  </section>
</template>

<script>

export default {
  data() {
    return {
      hash: '',
      info: {}
    }
  },
  created() {
    this.hash = this.$route.params.hash
    this.fetchData();
  },
  methods: {

    //
    fetchData() {
      this.pgLoading = true;
      this.axios.defaults.headers.common = {
        'X-Requested-With': 'XMLHttpRequest', // security to prevent CSRF attacks
      };
      const options = {
        url: window.baseURL + '/donation-vouchers/' + this.hash,
        method: 'GET',
        data: {},
        params: {
          locale: this.locale,
        }
      }
      this.$axios(options)
          .then(res => {
            this.pgLoading = false;
            this.info = res.data.data;
          })
          .catch(() => {
          })
          .finally(() => {
          });
    },
  },


}
</script>

<style>
#greating-card-container {
  display: flex;
  justify-content: center;
  align-items: center
}

.greating-card {
  height: 600px;
  width: 600px;
  background-image: url(/assets/img/donation-voucher/bg2.jpeg);
  background-repeat: no-repeat;
  background-size: contain;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: Almarai;
  text-align: center;
  color: #cfa35d !important;
}

.greating-card .meta {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  direction: rtl;
  max-width: 330px
}

.greating-card h2 {
  font-weight: 800;
  color: #43ac50
}

.greating-typo {
  width: 170px;
  margin-bottom: 20px
}

p , h5{
  color: #cfa35d !important;
}

</style>