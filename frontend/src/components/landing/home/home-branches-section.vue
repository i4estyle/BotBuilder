<template>
  <section
    :id="editable ? 'preview-section-branches' : undefined"
    class="section branches"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'branches')"
  >
    <div class="section-heading section-heading--centered">
      <h2
        :data-style-key="editable ? 'branches.heading' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('branches.heading')"
        @blur="editable && onTextChange($event, (val) => (branchesData.heading = val))"
      >
        {{ branchesData.heading }}
      </h2>
      <span class="section-heading__line" />
    </div>
    <div class="branches__grid">
      <div
        v-for="(branch, index) in branchesData.items"
        :key="index"
        class="branch-block"
        :data-reveal="editable ? undefined : ''"
      >
        <div class="branches__map">
          <iframe
            :src="branch.mapEmbedUrl"
            :title="branch.name"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          />
        </div>
        <article class="branch-card">
          <q-icon name="location_on" />
          <div class="branch-card__content">
            <strong
              :data-style-key="editable ? `branches.items.${index}.name` : undefined"
              :contenteditable="editable || undefined"
              :class="{ 'admin-inline-editable': editable }"
              :style="getStyleOverride(`branches.items.${index}.name`)"
              @blur="editable && onTextChange($event, (val) => (branch.name = val))"
              >{{ branch.name }}</strong
            >
            <span
              class="branch-card__address"
              :class="{ 'admin-inline-editable': editable }"
              :data-style-key="editable ? `branches.items.${index}.address` : undefined"
              :contenteditable="editable || undefined"
              :style="getStyleOverride(`branches.items.${index}.address`)"
              @blur="editable && onTextChange($event, (val) => (branch.address = val))"
              >{{ branch.address }}</span
            >
            <p
              :data-style-key="editable ? `branches.items.${index}.description` : undefined"
              :contenteditable="editable || undefined"
              :class="{ 'admin-inline-editable': editable }"
              :style="getStyleOverride(`branches.items.${index}.description`)"
              @blur="editable && onTextChange($event, (val) => (branch.description = val))"
            >
              {{ branch.description }}
            </p>
            <dl class="branch-card__hours">
              <div v-for="(hour, hIdx) in branch.hours" :key="hIdx">
                <dt
                  :data-style-key="
                    editable ? `branches.items.${index}.hours.${hIdx}.days` : undefined
                  "
                  :contenteditable="editable || undefined"
                  :class="{ 'admin-inline-editable': editable }"
                  :style="getStyleOverride(`branches.items.${index}.hours.${hIdx}.days`)"
                  @blur="editable && onTextChange($event, (val) => (hour.days = val))"
                >
                  {{ hour.days }}
                </dt>
                <dd
                  :data-style-key="
                    editable ? `branches.items.${index}.hours.${hIdx}.time` : undefined
                  "
                  :contenteditable="editable || undefined"
                  :class="{ 'admin-inline-editable': editable }"
                  :style="getStyleOverride(`branches.items.${index}.hours.${hIdx}.time`)"
                  @blur="editable && onTextChange($event, (val) => (hour.time = val))"
                >
                  {{ hour.time }}
                </dd>
              </div>
            </dl>
            <a
              :href="editable ? 'javascript:void(0)' : `tel:${branch.phone.replace(/-/g, '')}`"
              class="branch-card__phone"
              @click="editable && $event.preventDefault()"
            >
              <q-icon name="phone" />
              <span
                >{{ editorLocale === 'th-TH' ? 'โทร. ' : 'Tel. '
                }}<span
                  :data-style-key="editable ? `branches.items.${index}.phone` : undefined"
                  :contenteditable="editable || undefined"
                  :class="{ 'admin-inline-editable': editable }"
                  :style="getStyleOverride(`branches.items.${index}.phone`)"
                  @blur="editable && onTextChange($event, (val) => (branch.phone = val))"
                  >{{ branch.phone }}</span
                >
                ({{ editorLocale === 'th-TH' ? 'ครู' : 'Teacher '
                }}<span
                  :data-style-key="editable ? `branches.items.${index}.contactName` : undefined"
                  :contenteditable="editable || undefined"
                  :class="{ 'admin-inline-editable': editable }"
                  :style="getStyleOverride(`branches.items.${index}.contactName`)"
                  @blur="editable && onTextChange($event, (val) => (branch.contactName = val))"
                  >{{ branch.contactName }}</span
                >)</span
              >
            </a>
            <template v-if="getBranchRoute(index)">
              <span v-if="editable" class="branch-card__detail-link">
                {{
                  editorLocale === 'en-US'
                    ? `Explore ${branch.name} →`
                    : `ดูรายละเอียด${branch.name} →`
                }}
              </span>
              <RouterLink v-else :to="getBranchRoute(index)!" class="branch-card__detail-link">
                {{
                  editorLocale === 'en-US'
                    ? `Explore ${branch.name} →`
                    : `ดูรายละเอียด${branch.name} →`
                }}
              </RouterLink>
            </template>
          </div>
        </article>
      </div>
    </div>
    <AdminSectionBlockLayer section-id="branches" />
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import AdminSectionBlockLayer from '@/components/admin/sections/common/admin-section-block-layer.vue';
import { useWebsiteEditor } from '@/composables/use-website-editor';
import { onTextChange } from '@/utils/admin-helpers';

withDefaults(
  defineProps<{
    editable?: boolean;
    isActive?: boolean;
  }>(),
  { editable: false, isActive: false },
);

defineEmits<{
  (e: 'select', id: string): void;
}>();

const BRANCH_ROUTES = ['/bangsaen', '/sriracha'] as const;

function getBranchRoute(index: number): string | undefined {
  return BRANCH_ROUTES[index];
}

const { branches: branchesData, editorLocale, getStyleOverride } = useWebsiteEditor();
</script>
