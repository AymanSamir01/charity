<template>
      <div v-if="pgLoading" class="loadingLogo">
    <img src="/assets/img/logo/charity-logo.png" alt="children's heart logo" />
  </div>
    <div v-else class="">

        <Banner
            :background="(info.image) ? info.image.url: ''"
            :title="(!pgLoading) ? $t('app.gallery') : ''"
            :subtitle="(!pgLoading) ? $t('app.gallery') : ''">
        </Banner>

        <section class="gallery-area pt-50 pb-50">
            <div class="container">

                <div class="gallery-area pt-100 pb-70" :class="(locale == 'ar') ? 'rtl' : 'ltr'" style='display:none'>
                    <div v-if="pgLoading" class="section-title webkit-ml20per">
                        <div class="webkit-animation webkit-100-240"></div>
                    </div>

                    <div v-if="!pgLoading" class="section-title">
                        <span>
                            <i class="bx bx-images"></i>
                            {{ $t('gallery.title') }}
                        </span>
                        <h2 class="font-deco mb-3">
                            {{ info.title }}
                        </h2>
                        <p v-html="info.body"></p>
                    </div>
                </div>

                <div class="row">
                    <div 
                        v-for="(row, index) in rows" 
                        :key="index"
                        class="col-6 col-xl-4 col-lg-3 col-md-6">

                        <div class="gallery pos-rel text-center wow fadeInUp2 animated"
                            data-wow-delay=".3s">
                            <div class="gallery__thumb pos-rel mb-30">
                                <img :src="row.thumb" :alt="row.title" style='width:370px;height: 340px' loading="lazy" />
                            </div>
                            <div class="gallery__content">
                                <a 
                                    class="popup-image" 
                                    href="javascript:;"
                                    @click="openGallery(index)"
                                    data-imagelightbox="popup-btn">
                                    <i class="far fa-plus"></i>
                                    <h3>{{row.caption}}</h3>
                                </a>
                            </div>
                        </div>
                    
                        <LightBox
                            ref="lightbox"
                            :media="rows"
                            :show-caption="true"
                            :show-light-box="false">
                        </LightBox>

                    </div>
                </div>

                <!-- Pagination -->
                <Pagination
                    v-if="!pgLoading"
                    :currentPage="paginate.currentPage"
                    :itemsPerPage="paginate.itemsPerPage"
                    :resultCount="paginate.resultCount"
                    :nextPage="paginate.nextPage"
                    :prevPage="paginate.prevPage"

                    v-on:pageChange="handlePageChange">
                </Pagination>
                <!-- End Pagination -->

            </div>
        </section>

    </div>
</template>

<script>
// import iziToast from 'izitoast';
import LightBox from '../lightbox/App.vue';
export default {
    name: 'Gallery',
    components: {
        Banner: () => import('@/components/Banner.vue'),
        Pagination: () => import('@/components/Pagination.vue'),
        LightBox,
    },
    data(){
        return {
            locale: 'ar',
            pgLoading: true,
            info: '',
            rows: [],

            paginate: {
                currentPage: 1,
                itemsPerPage: 12,
                resultCount: 0,
                nextPage: 2,
                prevPage: 0,
            },
        }
    },
    mounted() {},
    created() {
        //  
        if(localStorage.getItem('locale')) {
            this.locale = localStorage.getItem('locale');
        }

        this.fetchData();    
    },
    methods: {
        //
        fetchData() {
            window.scrollTo(0,0);
            this.pgLoading = true;
            this.axios.defaults.headers.common = {
                'X-Requested-With': 'XMLHttpRequest', // security to prevent CSRF attacks
            };
            const options = {
                url: window.baseURL+'/galleries',
                method: 'GET',
                data: {},
                params: {
                    locale: this.locale,
                    status: 'active',
                    paginate: this.paginate.itemsPerPage,
                    page: this.paginate.currentPage
                }
            }
            this.$axios(options)
            .then(res => {
                this.pgLoading = false;
                this.rows = res.data.rows;

                // info
                this.info = res.data.info;

                // paginate
                this.paginate.currentPage = res.data.paginate.current_page;
                this.paginate.resultCount = res.data.paginate.total;
                this.paginate.nextPage    = res.data.paginate.next_page;
                this.paginate.prevPage    = res.data.paginate.prev_page;

            })
            .catch(() => { })
            .finally(() => { });
        },

        handlePageChange(event) {
            this.paginate.currentPage = event.currentPage;
            this.fetchData();
        },

        openGallery(index) {
            this.$refs.lightbox[index].showImage(index)
        },

    },
}
</script>