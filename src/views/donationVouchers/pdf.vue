<template>

  <pdf_1 v-if="template==1"></pdf_1>
  <pdf_2 v-else-if="template==2"></pdf_2>
  <pdf_3 v-else-if="template==3"></pdf_3>

</template>

<script>

import pdf_1 from "@/views/donationVouchers/PDF/pdf_1";
import pdf_2 from "@/views/donationVouchers/PDF/pdf_2";
import pdf_3 from "@/views/donationVouchers/PDF/pdf_3";

// import pdf_1 from "@/components/donationVouchers/PDF/pdf_1";
// import pdf_2 from "@/components/donationVouchers/PDF/pdf_2";
// import pdf_3 from "@/components/donationVouchers/PDF/pdf_3";

export default {
  components: {
    pdf_1,
    pdf_2,
    pdf_3
  },
  data() {
    return {
      template: '',
    }
  },
  created() {
    this.template = this.$route.params.template
  },
  methods: {},


}
</script>