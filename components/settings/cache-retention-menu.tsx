"use client";

import type { CacheRetention } from "@earendil-works/pi-ai";

const OPTIONS = [
	{ value: undefined, compact: "по умолчанию", label: "Pi по умолчанию", description: "Оставьте опцию неустановленной. Применяется нормальное поведение Пи и переопределение среды." },
	{ value: "none", compact: "не запрашиваемый", label: "Не требуйте кэширования", description: "Провайдеры могут все еще кэшировать автоматически." },
	{ value: "short", compact: "короткий", label: "Краткое хранение", description: "Короткое предпочтение Pass Pi. Продолжительность зависит от поставщика и модели." },
	{ value: "long", compact: "долгий", label: "Длительное хранение", description: "Давние предпочтения Pass Pi. Стоимость кэш-записи может быть выше." },
] as const;

export function cacheRetentionLabel(value: CacheRetention | undefined): string {
	return `Кэш: ${OPTIONS.find((option) => option.value === value)!.compact}`;
}

export function CacheRetentionMenu({ value, onPick }: {
	value: CacheRetention | undefined;
	onPick: (value: CacheRetention | undefined) => void;
}) {
	return <>
		<div className="border-b border-border px-2 pb-2">
			<p className="text-card-foreground">Срок хранения кеша</p>
			<p className="mt-1 text-muted-foreground">Контролирует предпочтения сохранения кэша, отправленные на Pi. Поддержка и продолжительность зависят от провайдера и модели. Это не гарантирует попадание кэша.</p>
		</div>
		{OPTIONS.map((option) => <button
			key={option.value ?? "default"}
			type="button"
			data-testid={`cache-retention-option-${option.value ?? "default"}`}
			aria-pressed={value === option.value}
			onClick={() => onPick(option.value)}
			className={`rounded-lg px-2 py-2 text-left transition-colors hover:bg-muted ${value === option.value ? "bg-muted/60" : ""}`}
		>
			<span className="flex justify-between gap-2 text-card-foreground"><span>{option.label}</span>{value === option.value && <span aria-hidden>✓</span>}</span>
			<span className="mt-1 block text-muted-foreground">{option.description}</span>
		</button>)}
	</>;
}
