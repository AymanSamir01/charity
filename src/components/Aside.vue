<template>
  <div class="">
    <aside class="slide-bar">
      <div class="close-mobile-menu">
        <a href="javascript:void(0);" aria-label="close mobile menu"><i class="fas fa-times"></i></a>
      </div>
      <!-- side-mobile-menu start -->
      <nav class="side-mobile-menu">
        <ul id="mobile-menu-active">
          <li @click="hideSidebar">
            <router-link :to="'/'" class="active">
              {{ $t("header.home") }}
            </router-link>
          </li>
          <!-- <li @click="hideSidebar">
                        <router-link 
                            :to="'/orphans'"
                            class="">
                            {{ $t('header.orphans') }}
                        </router-link>
                    </li> -->
          <li @click="hideSidebar">
            <router-link :to="'/categories'" class="">
              {{ $t("header.projects") }}
            </router-link>
          </li>
          <li @click="hideSidebar">
            <router-link :to="'/news'" class="">
              {{ $t("header.news") }}
            </router-link>
          </li>
          <li>
            <router-link
              class=""
              to="#"
              :class="this.$route.path == '/about' ? 'active' : ''"
            >
              {{ $t("app.about") }}
            </router-link>

            <ul class="submenu">
              <li @click="hideSidebar">
                <router-link
                  class=""
                  :to="'/about'"
                  :class="this.$route.path == '/about' ? 'active' : ''"
                >
                  {{ $t("app.about") }}
                </router-link>
              </li>
              <!-- <li @click="hideSidebar">
                                    <router-link 
                                        class="" 
                                        :to="'/preachers'">
                                        {{ $t('app.preachers') }}
                                    </router-link>
                                </li> -->
              <li @click="hideSidebar">
                <router-link
                  class=""
                  :to="'/directors'"
                  :class="this.$route.path == '/directors' ? 'active' : ''"
                >
                  {{ $t("app.directors") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link
                  class=""
                  :to="'/achievements'"
                  :class="this.$route.path == '/achievements' ? 'active' : ''"
                >
                  {{ $t("app.achievements") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link
                  class=""
                  :to="'/gallery'"
                  :class="this.$route.path == '/gallery' ? 'active' : ''"
                >
                  {{ $t("app.gallery") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link
                  class=""
                  :to="'/videos'"
                  :class="this.$route.path == '/videos' ? 'active' : ''"
                >
                  {{ $t("app.videos") }}
                </router-link>
              </li>
            </ul>
          </li>
          <li @click="hideSidebar">
            <router-link :to="'/contacts'" class="">
              {{ $t("app.contact_us") }}
            </router-link>
          </li>
          <li  @click="hideSidebar">
                    <router-link
                      class=""
                      :to="'/projectNomination'"
                      :class="this.$route.path == '/projectNomination' ? 'active' : ''"
                    >
                      {{ $t("app.projectNomination") }}
                    </router-link>
                  </li>
                  <li  @click="hideSidebar">
                    <router-link
                      class=""
                      :to="'/donationVouchers'"
                      :class="this.$route.path == '/donationVouchers' ? 'active' : ''"
                    >
                      {{ $t("app.donationVouchers") }}
                    </router-link>
                  </li>
                  <li  @click="hideSidebar">
                    <router-link
                      class=""
                      :to="'/volunteerRequest'"
                      :class="this.$route.path == '/volunteerRequest' ? 'active' : ''"
                    >
                      {{ $t("app.volunteerRequest") }}
                    </router-link>
                  </li>
        </ul>
      </nav>
    </aside>
  </div>
</template>

<script>
export default {
  name: "App",
  components: {
    //
  },
  data() {
    return {
      //
      pgLoading: true,
    };
  },
  watch: {
    //
  },
  created() {
    //
  },
  methods: {
    //
    hideSidebar() {
      console.log("clicked...");
      window.$(".slide-bar").removeClass("show");
      window.$("body").removeClass("on-side");
      window.$(".body-overlay").removeClass("active");
      window.$(".hamburger-menu > a").removeClass("active");
    },
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
</style>
