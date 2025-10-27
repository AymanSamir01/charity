<template>
    <div class="">

        <div class="header-top-area2 pos-rel pb-15 pt-10">
            <div class="container">
                <div class="row align-items-center d-flex justify-content-between">
                    <div class="col-md-2 d-none d-lg-block">
                        <div class="top-right-nav d-flex justify-content-start">
                            <ul>
                                <li  
                                    v-for="(social, index) in socials"
                                    :key="index">
                                    <a :href="social.provider_url" target="_blank" :aria-label="social.provider">
                                        <i :class="'fab fa-'+social.provider"></i>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-10 col-lg-8 d-flex">
                        <marquee onmouseover="this.stop();"  onmouseout="this.start();">
                            <a href="#">مشروع إغاثة ضحايا السيول</a>
                            <a href="#">مشروع إغاثة ضحايا السيول</a>
                            <a href="#">مشروع إغاثة ضحايا السيول</a>
                            <a href="#">مشروع إغاثة ضحايا السيول</a>
                        </marquee>
                    </div>
                    <div class="col-2 col-lg-2">
                        <div class="d-flex justify-content-end">
                            <div class="main-menu nav-tools-icon d-md-block lang-icon">
                                <ul>
                                <li>
                                    <a class="lang-selector d-flex align-items-center" aria-label="language change icon">
                                    <span class='d-none d-md-block'>تغيير اللغة</span>
                                    <i class="far fa-globe"></i> 
                                    </a>
                                    <ul class="submenu">
                                    <li>
                                        <a href="#" aria-label="arabic language">
                                        <img src="assets/img/ar.png" loading="lazy"/>
                                        العربية</a
                                        >
                                    </li>
                                    <li>
                                        <a href="#" aria-label="english language">
                                        <img src="assets/img/en.png" loading="lazy"/>
                                        الإنجليزية</a
                                        >
                                    </li>
                                    </ul>
                                </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

   </div>
</template>

<script>
export default {
    name: 'HeaderTop',
    components: {},
    data(){
        return {
            //
            socials: [],
            settings: {
                en: {
                    address: '',
                    phone: ''
                },
                ar: {
                    address: '',
                    phone: ''
                }
            },
            pgLoading: false,
        }
    },
    mounted() {},
    created() {
        //
        this.fetchData();

        if(localStorage.getItem('locale') == 'ar') {
            this.switchLang('ar');
        } else {
            this.switchLang('ar');
        }
    },
    methods: {
        //
        fetchData() {
            this.pgLoading = true;
            this.axios.defaults.headers.common = {
                'X-Requested-With': 'XMLHttpRequest', // security to prevent CSRF attacks
            };
            const options = {
                url: window.baseURL+'/socials',
                method: 'GET',
                data: {}
            }
            this.axios(options)
            .then(res => {
                this.pgLoading = false;
                this.socials = res.data.data.rows;
            })
            .catch(() => {})
            .finally(() => {});
        },

        switchLang: function(lang) {
            if(lang == 'ar') {
                this.$i18n.locale = 'ar';
                localStorage.setItem('locale', 'ar');
                document.body.classList.remove('ltr')
                document.body.classList.add('rtl')
            } else {
                this.$i18n.locale = 'en';
                localStorage.setItem('locale', 'en');
                document.body.classList.remove('rtl')
                document.body.classList.add('ltr')
            }
        },

    }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
</style>
