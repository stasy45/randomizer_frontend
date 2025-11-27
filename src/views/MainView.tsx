import { FC } from "react";
import css from './MainView.module.scss'
import { useUnit } from "effector-react";
import { $isLoading, $list, formSubmit } from "@/views/model.ts";
import { AutoForm, ButtonField, InputField } from "@/components/Form";


export const MainView: FC = () => {

  const [
    list,
    onFormSubmit,
    isLoading
  ] = useUnit([
    $list,
    formSubmit,
    $isLoading
  ])

  return (
    <div className={ css.container }>

      <div className={ css.container__content }>
        <AutoForm
          defaultValues={ {} }
          onSubmit={ onFormSubmit }
          className={ css.container__input }
        >
          <InputField
            name="to"
            placeholder="Количество участников"
          />
          <InputField
            name="count"
            placeholder="Количество призов"
          />
          <ButtonField
            text="Узнать победителей"
            className="mt-10"
            disabled={ isLoading }
          />
        </AutoForm>

        <div className={ css.container__list }>
          {
            list ?
              list.map((item, idx) => (
                <div key={ idx } className={ css.item }>
                  { item }
                </div>
              )) :
              null
          }
        </div>

      </div>

    </div>
  )
}