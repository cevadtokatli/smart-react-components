import Div from '@smart-react-components/core/Element/Div'
import { GenericProps } from '../types/form'
import extractElementProps from '@smart-react-components/core/element-props'
import intrinsicStyledCoreProps from '@smart-react-components/core/element-props/intrinsic-styled-core-props'
import useChangeEffect from '@smart-react-components/core/hooks/useChangeEffect'
import { Theme } from '@smart-react-components/core/theme'
import { ContentElement, JSXElementProps, PaletteProp, ResponsiveProp, SizeProp } from '@smart-react-components/core/types'
import React from 'react'
import { useTheme } from 'styled-components'
import Badge from '../Badge'
import BadgeIcon from '../Badge/BadgeIcon'
import BadgeList from '../Badge/BadgeList'
import FormBlockLabel from '../components/Form/FormBlockLabel'
import HiddenInput from '../components/Form/HiddenInput'
import InputWrapper from '../components/Input/InputWrapper'
import Dropdown from '../Dropdown'
import DropdownArrowIcon from '../Dropdown/DropdownArrowIcon'
import DropdownListElement from '../components/Dropdown/DropdownListElement'
import useAddons from '../hooks/useAddons'
import useSelectBoxItemList from '../hooks/useSelectBoxItemList'
import CloseIcon from '../icons/Close'
import InputElement from '../components/Input/InputElement'
import InputPlaceholder from '../components/Input/InputPlaceholder'
import useSelectBoxHover from '../hooks/useSelectBoxHover'
import useSelectSearch from '../hooks/useSelectSearch'
import { FormValue } from '../types'
import { getInputValue } from '../util/form'
import { applyResponsiveStyledProp } from '../util/props'
import { getWaveEffectPalette } from '../util/wave-effect'
import DropdownItem from '../Dropdown/DropdownItem'
import Input from '../Input'
import InputAddon from './SelectAddon'

export interface Props<T extends FormValue | FormValue[] = FormValue | FormValue[]> extends GenericProps<T>, Partial<ResponsiveProp<'searchInputSize', SizeProp>> {
  dropdownArrowIconElementProps?: JSXElementProps
  dropdownPalette?: PaletteProp
  hasSearch?: boolean
  isDropdownOutline?: boolean
  isSearchInputOutline?: boolean
  placeholder?: string
  searchInputPalette?: PaletteProp
  searchInputPlaceholder?: string
}

const SelectBox = React.forwardRef<HTMLInputElement, Props>((
  {
    dropdownArrowIconElementProps = {},
    elementProps = {},
    hasBorder = true,
    hasHover = true,
    hasSearch = false,
    hasWaveEffect = true,
    isBlock = true,
    isOutline = true,
    palette = 'primary',
    searchInputPlaceholder = 'Search...',
    shape = 'rectangle',
    size = 'medium',
    ...props
  },
  forwardRef
) => {
  const theme = useTheme() as Theme

  const formEl = React.useRef<HTMLDivElement>(null)

  const { itemList } = useSelectBoxItemList({ children: props.children })

  const handleBadgeClick = value => props.setActive((props.active as FormValue[]).filter(i => i !== value))

  const content = React.useMemo<ContentElement>(() => {
    if (
      typeof props.active === 'undefined'
      || props.active === null
      || (Array.isArray(props.active) && props.active.length === 0)
      || (props.active === '' && !itemList[''])
    ) {
      return <InputPlaceholder>{props.placeholder}</InputPlaceholder>
    }

    if (!Array.isArray(props.active)) {
      return <div>{itemList[String(props.active)]?.children}</div>
    }

    return (
      <BadgeList
        palette={palette}
        isSoft={props.isSoft}
        shape={shape}
        size={size}
        sizeSm={props.sizeSm}
        sizeMd={props.sizeMd}
        sizeLg={props.sizeLg}
        sizeXl={props.sizeXl}
      >
        {
          props.active
            .map(item => item)
            .sort((a, b) => itemList[String(a)].idx < itemList[String(b)].idx ? -1 : 1)
            .map(item => (
              <Badge key={String(item)} elementProps={{ 'data-src-not-clickable': true }}>
                <BadgeIcon onClick={() => handleBadgeClick(item)}>
                  <CloseIcon />
                </BadgeIcon>
                {itemList[String(item)].children}
              </Badge>
            ))
        }
      </BadgeList>
    )
  }, [props.active, props.placeholder, itemList])

  const [dropdownStatus, setDropdownStatus] = React.useState(false)

  const [searchValue, setSearchValue] = React.useState('')

  const waveEffectPalette = React.useMemo(() => getWaveEffectPalette(props, theme.$.vars.isDarkMode), [props.waveEffectPalette, palette, isOutline, props.isSoft, theme.$.vars.isDarkMode])

  const { optionList } = useSelectSearch({
    children: props.children,
    dropdownStatus,
    searchValue,
  })

  const { hovered, setHovered } = useSelectBoxHover({
    active: props.active,
    children: optionList,
    dropdownStatus,
    hasHover,
    isDisabled: props.isDisabled,
    setActive: props.setActive,
    setDropdownStatus,
  })

  useChangeEffect(() => {
    const event = new Event('src.fixedBox.setPosition')
    formEl.current.dispatchEvent(event)
  }, [content, optionList])

  const { leftAddon, rightAddon } = useAddons({
    Component: InputAddon,
    leftAddon: props.leftAddon,
    rightAddon: props.rightAddon,
    props: {
      cursorKey: 'selectBox',
      hasBorder,
      isDisabled: props.isDisabled,
      isFocused: false,
      isOutline,
      isSoft: props.isSoft,
      palette,
      shape,
      size,
      sizeSm: props.sizeSm,
      sizeMd: props.sizeMd,
      sizeLg: props.sizeLg,
      sizeXl: props.sizeXl,
    },
  })

  useChangeEffect(() => {
    setHovered(undefined)
  }, [optionList])

  const handleOptionClick = active => {
    props.setActive(active)

    if (!Array.isArray(active)) {
      setDropdownStatus(false)
    }
  }

  return (
    <Dropdown
      elementProps={elementProps}
      status={dropdownStatus}
      setStatus={setDropdownStatus}
    >
      <FormBlockLabel
        {...extractElementProps(props, [intrinsicStyledCoreProps])}
        as="div"
        cursorKey="selectBox"
        formSize={size}
        formSizeSm={props.sizeSm}
        formSizeMd={props.sizeMd}
        formSizeLg={props.sizeLg}
        formSizeXl={props.sizeXl}
        isBlock={isBlock}
        isDisabled={props.isDisabled}
        ref={formEl}
        palette={palette}
      >
        { props.label && <span>{props.label}</span> }
        <Div
          display="flex"
          flex="1 1 auto"
        >
          { leftAddon?.props?.isSeparated && leftAddon }
          <InputWrapper
            cursor="$cursor.selectBox"
            hasBorder={hasBorder}
            hasSeparatedLeftAddon={leftAddon?.props?.isSeparated}
            hasSeparatedRightAddon={rightAddon?.props?.isSeparated}
            isDisabled={props.isDisabled}
            isFocused={false}
            isOutline={isOutline}
            isSoft={props.isSoft}
            palette={palette}
            shape={shape}
          >
            { (leftAddon && !leftAddon?.props?.isSeparated) && leftAddon }
            <InputElement
              hasLeftAddon={!!leftAddon}
              hasRightAddon={!!rightAddon}
              inputSize={size}
              inputSizeSm={props.sizeSm}
              inputSizeMd={props.sizeMd}
              inputSizeLg={props.sizeLg}
              inputSizeXl={props.sizeXl}
              isDisabled={props.isDisabled}
              isFocused={false}
              isInput={false}
              isOutline={isOutline}
              isSoft={props.isSoft}
              palette={palette}
            >
              <HiddenInput
                onChange={() => {}}
                ref={forwardRef}
                value={getInputValue(props.active)}
                {...(props.isDisabled && { disabled: true })}
                {...(props.isRequired && { required: true })}
              />
              { content }
              <DropdownArrowIcon
                fill="currentcolor"
                {...applyResponsiveStyledProp({ ...props, size }, 'size', 'iconSize', v => `$size.icon.${v}`)}
                {...dropdownArrowIconElementProps}
              />
            </InputElement>
            { (rightAddon && !rightAddon?.props?.isSeparated) && rightAddon }
          </InputWrapper>
          { rightAddon?.props?.isSeparated && rightAddon }
        </Div>
      </FormBlockLabel>
      <DropdownListElement
        dropdownListSize={size}
        dropdownListSizeSm={props.sizeSm}
        dropdownListSizeMd={props.sizeMd}
        dropdownListSizeLg={props.sizeLg}
        dropdownListSizeXl={props.sizeXl}
        isOutline={props.isDropdownOutline ?? isOutline}
        isSoft={props.isSoft}
        palette={props.dropdownPalette ?? palette}
      >
        { hasSearch && (
          <DropdownItem
            elementProps={{
              cursor: 'initial',
            }}
            {...{
              hasHover: false,
              hasWaveEffect: false,
              isOutline: props.isDropdownOutline ?? isOutline,
              isSoft: props.isSoft,
              palette: props.dropdownPalette ?? palette,
              setStatus: () => {},
            }}
          >
            <Input
              isOutline={props.isSearchInputOutline ?? props.isDropdownOutline ?? isOutline}
              palette={props.searchInputPalette ?? props.dropdownPalette ?? palette}
              placeholder={searchInputPlaceholder}
              setValue={setSearchValue}
              size={props.searchInputSize ?? size}
              sizeSm={props.searchInputSizeSm ?? props.sizeSm}
              sizeMd={props.searchInputSizeMd ?? props.sizeMd}
              sizeLg={props.searchInputSizeLg ?? props.sizeLg}
              sizeXl={props.searchInputSizeLg ?? props.sizeXl}
              value={searchValue}
            />
          </DropdownItem>
        )}
        { optionList.map((item, idx) => item && React.cloneElement(item, {
          key: item.key ?? idx,
          active: props.active,
          cursorKey: 'selectBox',
          hasHover: false,
          hasWaveEffect,
          hovered,
          isEmbedded: false,
          isOutline: props.isDropdownOutline ?? isOutline,
          isSoft: props.isSoft,
          palette: props.dropdownPalette ?? palette,
          setActive: handleOptionClick,
          setHovered: hasHover ? setHovered : null,
          waveEffectPalette,
          ...(props.isDisabled && { isDisabled: true }),
        })) }
      </DropdownListElement>
    </Dropdown>
  )
})

export default SelectBox as <T extends FormValue | FormValue[] = FormValue | FormValue[]>(
  props: Props<T> & React.RefAttributes<HTMLInputElement>
) => React.ReactElement | null
