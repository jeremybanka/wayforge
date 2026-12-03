import { useSetter, useValue } from "@atom.io/react"
import type { ArkErrors } from "arktype"
import type { ReadableToken, WritableToken } from "atom.io"
import { capitalize } from "atom.io/internal"
import * as React from "react"

import {
	oneTimeCodeInputAtom,
	oneTimeCodeNewEmailInputAtom,
	passwordInputAtom,
} from "../../services/socket-auth-service"
import type { AccountEditingState, AccountString } from "./account-state"
import {
	accountEditingAtom,
	buttonBlockActiveAtom,
	otcLoginFieldLabelSelector,
	otcVerifyFieldLabelSelector,
	useElement,
} from "./account-state"
import css from "./AccountForm.module.css"

export type FormProps = {
	label: AccountString
	inputToken: WritableToken<string>
	issuesToken: ReadableToken<ArkErrors | null>
	inputElementToken: WritableToken<HTMLInputElement | null>
	initialState: AccountEditingState
	onSubmit: (value: string) => Promise<Error | string>
	onOpen?: (() => Promise<void>) | (() => void)
	onCancel?: (() => Promise<void>) | (() => void)
	extraIssues?: React.ReactNode
}
export function AccountForm({
	label,
	inputToken,
	issuesToken,
	inputElementToken,
	initialState,
	onSubmit,
	onOpen,
	onCancel,
	extraIssues,
}: FormProps): React.ReactNode {
	const input = useValue(inputToken)
	const setInput = useSetter(inputToken)

	const otc = useValue(oneTimeCodeInputAtom)
	const setOtc = useSetter(oneTimeCodeInputAtom)

	const otcEmailNew = useValue(oneTimeCodeNewEmailInputAtom)
	const setOtcEmailNew = useSetter(oneTimeCodeNewEmailInputAtom)

	const password = useValue(passwordInputAtom)
	const setPassword = useSetter(passwordInputAtom)

	const buttonBlockActive = useValue(buttonBlockActiveAtom)
	const setButtonBlockActive = useSetter(buttonBlockActiveAtom)

	const editingState = useValue(accountEditingAtom)
	const setEditing = useSetter(accountEditingAtom)

	const issues = useValue(issuesToken)?.issues
	const otcLoginFieldLabel = useValue(otcLoginFieldLabelSelector)
	const otcVerifyFieldLabel = useValue(otcVerifyFieldLabelSelector)

	const elementRef = useElement(inputElementToken)

	const isUsingForm = editingState[0] === label
	const currentField = editingState.at(-1)
	const [_, ...nextSteps] = editingState

	return (
		<account-form className={css.class}>
			<form
				onSubmit={async (e) => {
					e.preventDefault()
					if (buttonBlockActive) {
						setButtonBlockActive(false)
						return
					}
					console.log(`submitted! changing ${label} to`, input)
					const result = await onSubmit(input)
					if (Error.isError(result)) {
						console.error(result)
					}
				}}
			>
				{isUsingForm ? (
					<button
						type="button"
						onClick={async () => {
							await onCancel?.()
							setEditing([])
						}}
					>
						x
					</button>
				) : null}
				<form-fields>
					<label htmlFor={label}>
						{issues || extraIssues ? (
							<aside>
								{extraIssues}
								{issues?.map((issue) => (
									<span key={issue.path.join(`.`)}>{issue.message}</span>
								))}
							</aside>
						) : null}
						<span>
							{label === `new-password` ? `Password` : capitalize(label)}
						</span>
						<input
							id={label}
							type={label === `new-password` ? `password` : `text`}
							ref={elementRef}
							value={input}
							onChange={(e) => {
								setInput(e.target.value)
							}}
							autoComplete={label}
							autoCapitalize="none"
							disabled={currentField !== label}
						/>
					</label>
					{isUsingForm
						? nextSteps.map((field) => (
								<label key={`${label}-${field}`} htmlFor={`${label}-${field}`}>
									<span>
										{((): string => {
											switch (field) {
												case `otcLogin`:
													return otcLoginFieldLabel

												case `otcVerify`:
													return otcVerifyFieldLabel

												case `passwordLogin`:
													return `Password`
											}
										})()}
									</span>
									<input
										id={`${label}-otc`}
										type="text"
										ref={elementRef}
										value={(() => {
											switch (field) {
												case `otcLogin`:
													return otc
												case `otcVerify`:
													if (label === `email`) {
														return otcEmailNew
													}
													return otc
												case `passwordLogin`:
													return password
											}
										})()}
										onChange={(e) => {
											switch (field) {
												case `otcLogin`:
													setOtc(e.target.value)
													break
												case `otcVerify`:
													if (label === `email`) {
														setOtcEmailNew(e.target.value)
														break
													}
													setOtc(e.target.value)
													break
												case `passwordLogin`:
													setPassword(e.target.value)
											}
										}}
										autoComplete={
											label.includes(`otc`)
												? `one-time-code`
												: label.includes(`password`)
													? `password`
													: ``
										}
										autoCapitalize="none"
										disabled={field !== currentField}
									/>
								</label>
							))
						: null}
				</form-fields>
				{editingState[0] === label ? (
					<button type="submit">{`->`}</button>
				) : (
					<button
						type="button"
						onMouseDown={async () => {
							setButtonBlockActive(true)
							await onOpen?.()
							setEditing(initialState)
						}}
						onMouseUp={() => {
							setButtonBlockActive(false)
						}}
					>
						/
					</button>
				)}
			</form>
		</account-form>
	)
}
