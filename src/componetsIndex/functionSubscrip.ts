import { supabase } from '../supabase';
import { parseDate } from '../componetsAscetic/verificationAsceses';

//Функция загрузки фото 
export async function uploadAvatar(file: File) {
    try {
        // Получаем текущего пользователя
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) {
            throw new Error('Користувача не знайдено');
        }
        // Формируем путь к фотографии
        const filePath = `${user.id}/avatar.jpg`;
        // Загружаем фотографию в Storage
        const { error: uploadError } = await supabase.storage
            .from('avatars')
            .upload(filePath, file, {
                upsert: true,
                contentType: file.type
            });
        if (uploadError) throw uploadError;
        // Сохраняем путь в таблице profiles
        const { error: updateError } = await supabase
            .from('profiles')
            .upsert(
                { user_id: user.id, avatar_path: filePath },
                { onConflict: 'user_id' }
            );
        if (updateError) throw updateError;
        // Получаем публичную ссылку
        const { data } = supabase.storage
            .from('avatars')
            .getPublicUrl(filePath);
        return data.publicUrl;
    } catch (error) {
        console.error('Avatar upload error:', error);
        throw error;
    }
}


// Получаем количество активных аскез
export const loadActiveAscetics = async () => {
    
    try {
        // Получаем текущего пользователя
        const { data: { user }, error: userError } =  await supabase.auth.getUser();
        if (userError || !user) {
            throw new Error('Користувача не знайдено');
        }
        // Статус новых аскез хранится внутри зашифрованных данных,
        // поэтому его нельзя фильтровать напрямую в таблице.
        const { data: rows, error } = await supabase
            .from('ascetics')
            .select('*')
            .eq('user_id', user.id);
        if (error) throw error;

        let activeCount = 0;
        for (const row of rows ?? []) {
            let status = row.status;

            if (row.encrypted_data) {
                const { data: decryptedData, error: decryptError } = await supabase.functions.invoke('smooth-worker', {
                        body: {
                            action: 'decrypt',
                            id: row.id
                        }
                    });
                if (decryptError) throw decryptError;
                status = decryptedData?.data?.status;
            }
            if (status === 'active') activeCount++;
        }
        const activeCountElement = document.querySelector<HTMLElement>('#active-ascetics-count');
        if (activeCountElement) {
            activeCountElement.textContent = String(activeCount);
        }
    } catch (error) {
        console.error('Помилка завантаження активних аскез:', error);
    }
};

export const loadCompletedAscetics = async () => { 
        try {
        // Получаем текущего пользователя
        const { data: { user }, error: userError } =  await supabase.auth.getUser();
        if (userError || !user) {
            throw new Error('Користувача не знайдено');
        }
        // Статус новых аскез хранится внутри зашифрованных данных,
        // поэтому его нельзя фильтровать напрямую в таблице.
        const { data: rows, error } = await supabase
            .from('ascetics')
            .select('*')
            .eq('user_id', user.id);
        if (error) throw error;
        let completedCount = 0;
        for (const row of rows ?? []) {
            let status = row.status;
            if (row.encrypted_data) {
                const { data: decryptedData, error: decryptError } = await supabase.functions.invoke('smooth-worker', {
                        body: {
                            action: 'decrypt',
                            id: row.id
                        }
                    });
                if (decryptError) throw decryptError;
                status = decryptedData?.data?.status;
            }
           if (status === 'completed') {
                completedCount++;
            }
        }
       const completedElement = document.querySelector<HTMLElement>('#completed-ascetics-count');
        if (completedElement) {
            completedElement.textContent = String(completedCount);
        }
    } catch (error) {
        console.error('Помилка завантаження завершених аскез:', error);
    }
};

// Общий прогресс всех аскез
export const loadTotalProgress = async () => {
    try {
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) {
            throw new Error('Користувача не знайдено');
        }
        const { data: rows, error } = await supabase
            .from('ascetics')
            .select('*')
            .eq('user_id', user.id);
        if (error) throw error;
        let totalDays = 0;
        let completedDays = 0;
        for (const row of rows ?? []) {
            let asceticData;
            if (row.encrypted_data) {
                const { data: decryptedData, error: decryptError } = await supabase.functions.invoke('smooth-worker', {
                        body: {
                            action: 'decrypt',
                            id: row.id
                        }
                    });
                if (decryptError) throw decryptError;
                asceticData = decryptedData?.data;
            } else {
                asceticData = {
                    duration: row.duration,
                    completed_days: row.completed_days ?? []
                };
            }
            if (!asceticData?.duration) continue;
            const dates = asceticData.duration.split(' to ');
            const startDate = parseDate(dates[0]);
            if (!startDate) continue;
            const endDate = dates[1] ? parseDate(dates[1]) : new Date(startDate);
            if (!endDate) continue;
            if (
                Number.isNaN(startDate.getTime()) ||
                Number.isNaN(endDate.getTime()) ||
                endDate < startDate
            ) {
                continue;
            }
            startDate.setHours(0, 0, 0, 0);
            endDate.setHours(0, 0, 0, 0);
            const days = Math.round((endDate.getTime() - startDate.getTime()) / 86400000 ) + 1;
            totalDays += days;
            completedDays += Array.isArray(asceticData.completed_days) ? asceticData.completed_days.length : 0;}
        const progress = totalDays > 0 ? Math.min(100, Math.round(completedDays / totalDays * 100)) : 0;
        const percentElement = document.querySelector<HTMLElement>('#total-progress-percent');
        const fillElement = document.querySelector<HTMLElement>('#total-progress-fill');
        if (percentElement) {
            percentElement.textContent = `${progress}%`;
        }
        if (fillElement) {
            fillElement.style.width = `${progress}%`;
        }
    } catch (error) {
        console.error('Помилка завантаження загального прогресу:', error);
    }
};

// Общее количество уникальных дней активности
export const loadTotalDays = async () => {
    try {
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) {
            throw new Error('Користувача не знайдено');
        }
        const { data: rows, error } = await supabase
            .from('ascetics')
            .select('*')
            .eq('user_id', user.id);
        if (error) throw error;
        // Собираем уникальные даты
        const activeDates = new Set<string>();
        for (const row of rows ?? []) {
            let asceticData;
            if (row.encrypted_data) {
                const { data: decryptedData, error: decryptError } =  await supabase.functions.invoke('smooth-worker', {
                        body: {
                            action: 'decrypt',
                            id: row.id
                        }
                    });
                if (decryptError) throw decryptError;
                asceticData = decryptedData?.data;
            } else {
                asceticData = {
                    completed_days: row.completed_days ?? []
                };
            }
            if (Array.isArray(asceticData?.completed_days)) {
                for (const date of asceticData.completed_days) {
                    activeDates.add(date);
                }
            }
        }
        const totalDays = activeDates.size;
        const daysElement = document.querySelector<HTMLElement>('#total-days-count');
        const iconElement = document.querySelector<HTMLElement>('#days-icon');
        if (daysElement) {
            daysElement.textContent = String(totalDays);
        }
        if (iconElement) {
            if (totalDays > 30) {
                iconElement.textContent = '🔥';
            } else if (totalDays > 7) {
                iconElement.textContent = '💪';
            } else {
                iconElement.innerHTML = '<i class="fa-regular fa-calendar"></i>';
            }
        }
    } catch (error) {
        console.error('Помилка завантаження днів активності:', error);
    }
};

// Загрузка ника пользователя
export const loadProfileNickname = async () => {
    try {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (error || !user) {
            throw new Error('Користувача не знайдено');
        }
        const nicknameElement = document.querySelector<HTMLElement>('#profile-nickname');
        if (nicknameElement) {
            nicknameElement.textContent =  user.user_metadata?.nickname || 'User'; }
    } catch (error) {
        console.error('Помилка завантаження нікнейму:', error);
    }
};

// Загружает список один раз и расшифровывает каждую аскезу только один раз.
export const loadProfileStatistics = async () => {
    try {
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) throw new Error('Користувача не знайдено');

        const { data: rows, error } = await supabase
            .from('ascetics')
            .select('*')
            .eq('user_id', user.id);
        if (error) throw error;

        const ascetics = await Promise.all((rows ?? []).map(async (row) => {
            if (!row.encrypted_data) {
                return {
                    status: row.status,
                    duration: row.duration,
                    completedDays: Array.isArray(row.completed_days) ? row.completed_days : []
                };
            }

            const { data, error: decryptError } = await supabase.functions.invoke('smooth-worker', {
                body: { action: 'decrypt', id: row.id }
            });
            if (decryptError) throw decryptError;

            return {
                status: data?.data?.status,
                duration: data?.data?.duration,
                completedDays: Array.isArray(data?.data?.completed_days) ? data.data.completed_days : []
            };
        }));

        const activeCount = ascetics.filter((item) => item.status === 'active').length;
        const completedCount = ascetics.filter((item) => item.status === 'completed').length;
        const uniqueCompletedDates = new Set<string>();
        let totalScheduledDays = 0;
        let totalCompletedDays = 0;

        for (const ascetic of ascetics) {
            for (const date of ascetic.completedDays) {
                if (typeof date === 'string') uniqueCompletedDates.add(date);
            }
            totalCompletedDays += ascetic.completedDays.length;

            if (!ascetic.duration) continue;
            const [startText, endText] = ascetic.duration.split(' to ');
            const startDate = parseDate(startText);
            const endDate = endText ? parseDate(endText) : (startDate && new Date(startDate));
            if (!startDate || !endDate || Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime()) || endDate < startDate) continue;

            startDate.setHours(0, 0, 0, 0);
            endDate.setHours(0, 0, 0, 0);
            totalScheduledDays += Math.round((endDate.getTime() - startDate.getTime()) / 86400000) + 1;
        }

        const progress = totalScheduledDays > 0
            ? Math.min(100, Math.round(totalCompletedDays / totalScheduledDays * 100))
            : 0;
        const setText = (selector: string, value: string | number) => {
            const element = document.querySelector<HTMLElement>(selector);
            if (element) element.textContent = String(value);
        };

        setText('#active-ascetics-count', activeCount);
        setText('#completed-ascetics-count', completedCount);
        setText('#total-days-count', uniqueCompletedDates.size);
        setText('#total-progress-percent', `${progress}%`);

        const fillElement = document.querySelector<HTMLElement>('#total-progress-fill');
        if (fillElement) fillElement.style.width = `${progress}%`;

        const iconElement = document.querySelector<HTMLElement>('#days-icon');
        if (iconElement) {
            if (uniqueCompletedDates.size > 30) iconElement.textContent = '🔥';
            else if (uniqueCompletedDates.size > 7) iconElement.textContent = '💪';
            else iconElement.innerHTML = '<i class="fa-regular fa-calendar"></i>';
        }
    } catch (error) {
        console.error('Помилка завантаження статистики профілю:', error);
    }
};
