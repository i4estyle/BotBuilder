<template>
  <section
    :id="editable ? 'preview-section-studentProjects' : undefined"
    class="section student-projects"
    :class="{
      'admin-preview-section': editable,
      'admin-preview-section--active': editable && isActive,
    }"
    @click="editable && $emit('select', 'studentProjects')"
  >
    <div class="student-projects__intro" :data-reveal="editable ? undefined : ''">
      <p
        class="section-kicker"
        :class="{ 'admin-inline-editable': editable }"
        :data-style-key="editable ? 'studentProjects.kicker' : undefined"
        :contenteditable="editable || undefined"
        :style="getStyleOverride('studentProjects.kicker')"
        @blur="editable && onTextChange($event, (val) => (studentProjectsData.kicker = val))"
      >
        {{ studentProjectsData.kicker }}
      </p>
      <h2
        :data-style-key="editable ? 'studentProjects.heading' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('studentProjects.heading')"
        @blur="editable && onTextChange($event, (val) => (studentProjectsData.heading = val))"
      >
        {{ studentProjectsData.heading }}
      </h2>
      <p
        :data-style-key="editable ? 'studentProjects.lead' : undefined"
        :contenteditable="editable || undefined"
        :class="{ 'admin-inline-editable': editable }"
        :style="getStyleOverride('studentProjects.lead')"
        @blur="editable && onTextChange($event, (val) => (studentProjectsData.lead = val))"
      >
        {{ studentProjectsData.lead }}
      </p>
    </div>

    <div class="student-projects__grid" :data-reveal="editable ? undefined : ''">
      <article class="student-projects__feature">
        <div
          class="student-projects__media"
          :class="{ 'admin-image-hover-trigger': editable }"
          :data-image-key="editable ? 'studentProjects.feature' : undefined"
          :data-style-key="editable ? 'studentProjects.feature' : undefined"
          :style="getStyleOverride('studentProjects.feature')"
        >
          <img
            :src="resolveAssetUrl(studentProjectsData.feature.image)"
            :alt="studentProjectsData.feature.imageAlt"
            loading="lazy"
            decoding="async"
          />
          <div v-if="editable" class="admin-image-hover-overlay">
            <q-icon name="photo_camera" size="28px" />
            <span>ปรับแต่งรูป</span>
          </div>
        </div>
        <div class="student-projects__overlay">
          <span
            :data-style-key="editable ? 'studentProjects.feature.tag' : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride('studentProjects.feature.tag')"
            @blur="
              editable && onTextChange($event, (val) => (studentProjectsData.feature.tag = val))
            "
            >{{ studentProjectsData.feature.tag }}</span
          >
          <h3
            :data-style-key="editable ? 'studentProjects.feature.title' : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride('studentProjects.feature.title')"
            @blur="
              editable && onTextChange($event, (val) => (studentProjectsData.feature.title = val))
            "
          >
            {{ studentProjectsData.feature.title }}
          </h3>
          <p
            :data-style-key="editable ? 'studentProjects.feature.description' : undefined"
            :contenteditable="editable || undefined"
            :class="{ 'admin-inline-editable': editable }"
            :style="getStyleOverride('studentProjects.feature.description')"
            @blur="
              editable &&
              onTextChange($event, (val) => (studentProjectsData.feature.description = val))
            "
          >
            {{ studentProjectsData.feature.description }}
          </p>
        </div>
      </article>

      <div class="student-projects__stack">
        <article>
          <div
            class="student-projects__media"
            :class="{ 'admin-image-hover-trigger': editable }"
            :data-image-key="editable ? 'studentProjects.stack1' : undefined"
            :data-style-key="editable ? 'studentProjects.stack1' : undefined"
            :style="getStyleOverride('studentProjects.stack1')"
          >
            <img
              :src="resolveAssetUrl(studentProjectsData.stack1.image)"
              :alt="studentProjectsData.stack1.imageAlt"
              loading="lazy"
              decoding="async"
            />
            <div v-if="editable" class="admin-image-hover-overlay">
              <q-icon name="photo_camera" size="24px" />
              <span>ปรับแต่งรูป</span>
            </div>
          </div>
          <div class="student-projects__overlay">
            <span
              :data-style-key="editable ? 'studentProjects.stack1.tag' : undefined"
              :contenteditable="editable || undefined"
              :class="{ 'admin-inline-editable': editable }"
              :style="getStyleOverride('studentProjects.stack1.tag')"
              @blur="
                editable && onTextChange($event, (val) => (studentProjectsData.stack1.tag = val))
              "
              >{{ studentProjectsData.stack1.tag }}</span
            >
            <h3
              :data-style-key="editable ? 'studentProjects.stack1.title' : undefined"
              :contenteditable="editable || undefined"
              :class="{ 'admin-inline-editable': editable }"
              :style="getStyleOverride('studentProjects.stack1.title')"
              @blur="
                editable && onTextChange($event, (val) => (studentProjectsData.stack1.title = val))
              "
            >
              {{ studentProjectsData.stack1.title }}
            </h3>
          </div>
        </article>

        <article>
          <div
            class="student-projects__media"
            :class="{ 'admin-image-hover-trigger': editable }"
            :data-image-key="editable ? 'studentProjects.stack2' : undefined"
            :data-style-key="editable ? 'studentProjects.stack2' : undefined"
            :style="getStyleOverride('studentProjects.stack2')"
          >
            <img
              :src="resolveAssetUrl(studentProjectsData.stack2.image)"
              :alt="studentProjectsData.stack2.imageAlt"
              loading="lazy"
              decoding="async"
            />
            <div v-if="editable" class="admin-image-hover-overlay">
              <q-icon name="photo_camera" size="24px" />
              <span>ปรับแต่งรูป</span>
            </div>
          </div>
          <div class="student-projects__overlay">
            <span
              :data-style-key="editable ? 'studentProjects.stack2.tag' : undefined"
              :contenteditable="editable || undefined"
              :class="{ 'admin-inline-editable': editable }"
              :style="getStyleOverride('studentProjects.stack2.tag')"
              @blur="
                editable && onTextChange($event, (val) => (studentProjectsData.stack2.tag = val))
              "
              >{{ studentProjectsData.stack2.tag }}</span
            >
            <h3
              :data-style-key="editable ? 'studentProjects.stack2.title' : undefined"
              :contenteditable="editable || undefined"
              :class="{ 'admin-inline-editable': editable }"
              :style="getStyleOverride('studentProjects.stack2.title')"
              @blur="
                editable && onTextChange($event, (val) => (studentProjectsData.stack2.title = val))
              "
            >
              {{ studentProjectsData.stack2.title }}
            </h3>
          </div>
        </article>
      </div>
    </div>

    <AdminSectionBlockLayer section-id="studentProjects" />
  </section>
</template>

<script setup lang="ts">
import AdminSectionBlockLayer from '@/components/admin/sections/common/admin-section-block-layer.vue';
import { useWebsiteEditor } from '@/composables/use-website-editor';
import { onTextChange } from '@/utils/admin-helpers';
import { resolveAssetUrl } from '@/utils/asset-helper';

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

const { studentProjects: studentProjectsData, getStyleOverride } = useWebsiteEditor();
</script>
