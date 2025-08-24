<template>
  <div
    class="member-details"
    :class="{ condensed, expanded }"
    @click="showMemberModal(member)"
  >
    <div class="avatar-container">
      <avatar
        :member="member"
        :hide-class-badge="classBadgePosition !== 'under-avatar'"
        @click.native="$emit('click')"
        @mouseover.native="$emit('onHover')"
        @mouseout.native="$emit('onHover')"
      />
    </div>
    <div
      class="member-stats"
      :class="{ 'mt-2': !isHeader }"
    >
      <div class="profile-first-row">
        <class-badge
          v-if="classBadgePosition === 'next-to-name'"
          :member-class="member.stats.class"
        />
        <div class="member-info">
          <h3 class="character-name">
            <span v-if="member.contributor && member.contributor.level > 0 && !disableNameStyling">
              <user-link
                :user-id="member._id"
                :name="member.profile.name"
                :backer="member.backer"
                :contributor="member.contributor"
                :show-buffed="isBuffed"
                :context="'profile'"
              />
            </span>
            <div v-else class="name-with-buff">
              <span>{{ member.profile.name }}</span>
              <div
                v-if="isBuffed"
                v-b-tooltip.hover.bottom="$t('buffed')"
                class="is-buffed ml-2 mt-n1"
              >
                <div
                  class="svg-icon"
                  v-html="icons.buff"
                ></div>
              </div>
            </div>
          </h3>
          <div class="small-text character-level">
            <span
              v-if="member.auth && member.auth.local && member.auth.local.username"
              class="mr-1"
            >@{{ member.auth.local.username }}</span>
            <span
              v-if="member.auth && member.auth.local && member.auth.local.username"
              class="mr-1"
            >•</span>
            <span>{{ characterLevel }}</span>
          </div>
        </div>
      </div>
      <div class="stats-bars">
        <stats-bar
          :icon="icons.health"
          :value="member.stats.hp"
          :max-value="MAX_HEALTH"
          :tooltip="$t('health')"
          progress-class="bg-health"
          :condensed="condensed"
        />
        <stats-bar
          :icon="icons.experience"
          :value="member.stats.exp"
          :max-value="toNextLevel"
          :tooltip="$t('experience')"
          progress-class="bg-experience"
          :condensed="condensed"
        />
        <stats-bar
          v-if="hasClass"
          :icon="icons.mana"
          :value="member.stats.mp"
          :max-value="maxMP"
          :tooltip="$t('mana')"
          progress-class="bg-mana"
          :condensed="condensed"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  @import '@/assets/scss/colors.scss';

  .member-details {
    display: flex;
    white-space: nowrap;
    transition: all 0.15s ease-out;

    .avatar-container {
      margin-bottom: 20px;
      flex-shrink: 0;
    }

    // Mobile responsive layout
    @media (max-width: 768px) {
      flex-direction: column;
      align-items: center;
      text-align: center;
      white-space: normal;
      
      .avatar-container {
        margin-bottom: 16px;
      }
    }
  }

  .standard-page .member-details {
    padding-left: 24px;
    
    @media (max-width: 768px) {
      padding-left: 16px;
      padding-right: 16px;
    }
  }

  .member-stats {
    padding-left: 12px;
    opacity: 1;
    transition: width 0.15s ease-out;
    flex-grow: 1;
    
    @media (max-width: 768px) {
      padding-left: 0;
      width: 100%;
    }
  }

  .member-details.condensed:not(.expanded) .member-stats {
    opacity: 0;
    display: none;
  }

  .profile-first-row {
    display: flex;
    align-items: center;
    margin-bottom: .5em;
    
    @media (max-width: 768px) {
      flex-direction: column;
      align-items: center;
      margin-bottom: 1em;
    }
  }

  .member-info {
    display: flex;
    flex-direction: column;
    margin-left: 8px;
    
    @media (max-width: 768px) {
      margin-left: 0;
      margin-top: 8px;
      align-items: center;
    }
  }

  .name-with-buff {
    display: flex;
    align-items: center;
    
    @media (max-width: 768px) {
      justify-content: center;
    }
  }

  .small-text {
    color: $header-color;
  }

  .character-name {
    margin-bottom: 1px;
    color: $white;
    
    @media (max-width: 576px) {
      font-size: 1.1rem;
    }
  }

  .character-level {
    font-style: normal;
    margin-bottom: .5em;
    
    @media (max-width: 576px) {
      font-size: 0.85rem;
    }
  }

  .stats-bars {
    @media (max-width: 768px) {
      width: 100%;
      max-width: 300px;
      margin: 0 auto;
    }
  }

  .is-buffed {
    width: 20px;
    height: 20px;
    background: $header-dark-background;
    display: inline-block;
    vertical-align: middle;
    padding-top: 4px;

    .svg-icon {
      display: block;
      width: 10px;
      height: 12px;
      margin: 0 auto;
    }
  }

  // Condensed version
  .member-details.condensed.expanded {
    background: $header-dark-background;
    box-shadow: 0 0 0px 8px $header-dark-background;
    position: relative;
    z-index: 8;

    .is-buffed {
      background-color: $purple-50;
    }

    .member-stats {
      background: $header-dark-background;
      position: absolute;
      right: 100%;
      height: calc(100% + 18px);
      margin-top: -10px;
      margin-right: 1px;
      padding-top: 9px;
      padding-bottom: 24px;
      padding-right: 16px;
      padding-bottom: 14px;
      border-top-left-radius: 4px;
      border-bottom-left-radius: 4px;
      z-index: 9;
      
      // Override for mobile - disable absolute positioning
      @media (max-width: 768px) {
        position: static;
        right: auto;
        height: auto;
        margin: 16px 0 0 0;
        padding: 16px;
        border-radius: 4px;
        width: 100%;
      }
    }
    
    // Mobile condensed layout
    @media (max-width: 768px) {
      flex-direction: column;
      padding: 16px;
    }
  }

  // Additional mobile adjustments
  @media (max-width: 576px) {
    .member-details {
      padding: 12px;
    }
    
    .standard-page .member-details {
      padding: 12px;
    }
  }
</style>

<script>
import { toNextLevel } from '@/../../common/script/statHelpers';
import statsComputed from '@/../../common/script/libs/statsComputed';
import percent from '@/../../common/script/libs/percent';
import Avatar from './avatar';
import ClassBadge from './members/classBadge';
import { mapState } from '@/libs/store';
import StatsBar from './ui/statsbar';
import userLink from './userLink';

import buffIcon from '@/assets/svg/buff.svg?raw';
import healthIcon from '@/assets/svg/health.svg?raw';
import experienceIcon from '@/assets/svg/experience.svg?raw';
import manaIcon from '@/assets/svg/mana.svg?raw';

export default {
  components: {
    Avatar,
    ClassBadge,
    StatsBar,
    userLink,
  },
  filters: {
    statFloor (value) {
      if (value < 1 && value > 0) {
        return Math.ceil(value * 10) / 10;
      }
      return Math.floor(value);
    },
  },
  props: {
    member: {
      type: Object,
      required: true,
    },
    condensed: {
      type: Boolean,
      default: false,
    },
    expanded: {
      type: Boolean,
      default: false,
    },
    classBadgePosition: {
      type: String,
      default: 'under-avatar', // next-to-name or hidden
    },
    isHeader: {
      type: Boolean,
      default: false,
    },
    disableNameStyling: {
      type: Boolean,
      default: false,
    },
  },
  data () {
    return {
      icons: Object.freeze({
        buff: buffIcon,
        health: healthIcon,
        experience: experienceIcon,
        mana: manaIcon,
      }),
    };
  },
  computed: {
    ...mapState({
      MAX_HEALTH: 'constants.MAX_HEALTH',
    }),
    maxMP () {
      return statsComputed(this.member).maxMP;
    },
    toNextLevel () { // Exp to next level
      return toNextLevel(this.member.stats.lvl);
    },
    characterLevel () {
      return `${this.$t('level')} ${this.member.stats.lvl} ${
        this.member.stats.class ? this.$t(this.member.stats.class) : ''
      }`;
    },
    isBuffed () {
      return this.$store.getters['members:isBuffed'](this.member);
    },
    hasClass () {
      return this.$store.getters['members:hasClass'](this.member);
    },
  },
  methods: {
    percent,
    showMemberModal (member) {
      if (this.$route.name === 'userProfile' && this.$route.params?.userId === member._id) {
        return;
      }
      this.$router.push({ name: 'userProfile', params: { userId: member._id } });
    },
  },
};
</script>