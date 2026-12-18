<template>
    <div class="signin-page row no-wrap items-stretch">
        <pitch-panel class="gt-sm" />
        <div class="col signin-page__form row items-center justify-center">
            <signin-form
                :mode="mode"
                :busy="busy"
                @update:mode="setMode"
                @submit="signIn"
                @forgot="notice.preview()"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PitchPanel from 'components/signin/PitchPanel.vue';
import SigninForm, { type SigninMode } from 'components/signin/SigninForm.vue';
import { useNotice } from 'src/composables/useNotice';
import { AFTER_SIGNIN_ROUTE } from 'src/router';
import { useAuthStore } from 'src/stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const notice = useNotice();

const busy = ref(false);

// The page opens on "Create account". The "Sign in" button of the top navigation adds
// ?mode=signin.
const mode = computed<SigninMode>(() => (route.query.mode === 'signin' ? 'signin' : 'create'));

async function setMode(next: SigninMode) {
    const query = { ...route.query };
    delete query.mode;
    if (next === 'signin') {
        query.mode = 'signin';
    }
    await router.replace({ query });
}

// The page that the visitor asked for before the sign-in, when it is a path of this site.
// Any other value is ignored, so a crafted link cannot send the visitor elsewhere.
const requestedPath = computed(() => {
    const redirect = Array.isArray(route.query.redirect)
        ? route.query.redirect[0]
        : route.query.redirect;
    if (redirect?.startsWith('/') && !redirect.startsWith('//')) {
        return redirect;
    }
    return null;
});

// Every button of the form opens the demo session. Nothing typed is sent.
async function signIn() {
    busy.value = true;
    try {
        await auth.signIn();
        await router.replace(requestedPath.value ?? { name: AFTER_SIGNIN_ROUTE });
    } finally {
        busy.value = false;
    }
}
</script>

<style scoped lang="scss">
.signin-page {
    min-width: 0;

    &__form {
        min-width: 0;
        padding: var(--or-space-32) var(--or-page-padding-x);
    }
}
</style>
