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
          <li @click="hideSidebar">
            <router-link :to="'/'" class="active">
              {{ $t("app.urgent_relief") }}
            </router-link>
          </li>
          <li>
            <router-link :to="'/'" class="active">
              {{ $t("app.support_and_relief") }}
            </router-link>
            <ul class="submenu">
              <li @click="hideSidebar">
                <router-link class="" :to="'/about'" :class="this.$route.path == '/about' ? 'active' : ''">
                  {{ $t("app.building_hospitals_and_medical_centers") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link class="" :to="'/directors'" :class="this.$route.path == '/directors' ? 'active' : ''">
                  {{ $t("app.performing_urgent_surgical_operations") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link class="" :to="'/achievements'"
                  :class="this.$route.path == '/achievements' ? 'active' : ''">
                  {{ $t("app.providing_medical_equipment") }}
                </router-link>
              </li>
            </ul>
          </li>
          <li>
            <router-link :to="'/'" class="active">
              {{ $t("app.support_and_care") }}
            </router-link>

            <ul class="submenu">
              <li @click="hideSidebar">
                <router-link class="" :to="'/about'" :class="this.$route.path == '/about' ? 'active' : ''">
                  {{ $t("app.providing_medicines") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link class="" :to="'/directors'" :class="this.$route.path == '/directors' ? 'active' : ''">
                  {{ $t("app.providing_and_replacing_heart_devices") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link class="" :to="'/achievements'"
                  :class="this.$route.path == '/achievements' ? 'active' : ''">
                  {{ $t("app.conducting_examinations_and_diagnosis") }}
                </router-link>
              </li>
            </ul>
          </li>
          <!-- <li @click="hideSidebar">
                        <router-link 
                            :to="'/orphans'"
                            class="">
                            {{ $t('header.orphans') }}
                        </router-link>
                    </li> -->
          <li>
            <router-link :to="'/categories'" class="">
              {{ $t("header.projects") }}
            </router-link>

            <ul class="submenu">
              <li @click="hideSidebar">
                <router-link class="" :to="'/about'" :class="this.$route.path == '/about' ? 'active' : ''">
                  {{ $t("app.performing_surgical_operations") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link class="" :to="'/directors'" :class="this.$route.path == '/directors' ? 'active' : ''">
                  {{ $t("app.support_and_care_for_children_with_heart_disease") }}
                </router-link>
              </li>
            </ul>
          </li>
          <li @click="hideSidebar">
            <router-link :to="'/'" class="">
              {{ $t("app.zakat_and_charity") }}
            </router-link>
          </li>
          <li>
            <router-link :to="'/'" class="">
              {{ $t("app.endowments") }}
            </router-link>

            <ul class="submenu">
              <li @click="hideSidebar">
                <router-link class="" :to="'/about'" :class="this.$route.path == '/about' ? 'active' : ''">
                  {{ $t("app.general_sustainability_endowment") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link class="" :to="'/directors'" :class="this.$route.path == '/directors' ? 'active' : ''">
                  {{ $t("app.childrens_heart_endowment") }}
                </router-link>
              </li>
            </ul>
          </li>
          <li>
            <router-link :to="'/'" class="">
              {{ $t("app.services") }}
            </router-link>

            <ul class="submenu">
              <li @click="hideSidebar">
                <router-link class="" :to="'/about'" :class="this.$route.path == '/about' ? 'active' : ''">
                  {{ $t("app.design_a_project") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link class="" :to="'/directors'" :class="this.$route.path == '/directors' ? 'active' : ''">
                  {{ $t("app.dedicate_a_donation") }}
                </router-link>
              </li>


              <li @click="hideSidebar">
                <router-link class="" :to="'/directors'" :class="this.$route.path == '/directors' ? 'active' : ''">
                  {{ $t("app.volunteer_request") }}
                </router-link>
              </li>

              <li @click="hideSidebar">
                <router-link class="" :to="'/directors'" :class="this.$route.path == '/directors' ? 'active' : ''">
                  {{ $t("app.zakat_calculator_in_the_header_and_here_as_well") }}
                </router-link>
              </li>
            </ul>
          </li>
          <!-- <li @click="hideSidebar">
            <router-link :to="'/'" class="">
              {{ $t("app.about") }}
            </router-link>
          </li>
          <li @click="hideSidebar">
            <router-link :to="'/news'" class="">
              {{ $t("header.news") }}
            </router-link>
          </li> -->
          <li>
            <router-link class="" to="#" :class="this.$route.path == '/about' ? 'active' : ''">
              {{ $t("app.about") }}
            </router-link>

            <ul class="submenu">
              <li @click="hideSidebar">
                <router-link class="" :to="'/news'" :class="this.$route.path == '/news' ? 'active' : ''">
                  {{ $t("app.news") }}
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
                <router-link class="" :to="'/directors'" :class="this.$route.path == '/directors' ? 'active' : ''">
                  {{ $t("app.about_us") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link class="" :to="'/contacts'" :class="this.$route.path == '/contacts' ? 'active' : ''">
                  {{ $t("app.contact_us") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link class="" :to="'/gallery'" :class="this.$route.path == '/gallery' ? 'active' : ''">
                  {{ $t("app.basic_system") }}
                </router-link>
              </li>
              <li @click="hideSidebar">
                <router-link class="" :to="'/videos'" :class="this.$route.path == '/videos' ? 'active' : ''">
                  {{ $t("app.board_of_directors") }}
                </router-link>
              </li>
            </ul>
          </li>
          <!-- <li @click="hideSidebar">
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
                  </li> -->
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
<style scoped></style>
