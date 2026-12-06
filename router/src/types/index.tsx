import { Params } from 'react-router'

export type CancelCallback = () => void

export type LazyModule = () => Promise<any>

export interface Match {
  isExact: boolean
  key: string
  params: Params<string>
  path: string
  url: string
}

export interface RouteModule {
  children?: RouteModule[]
  isExact?: boolean
  module: LazyModule
  path: string
  searchKeys?: string[]
  defaultSearchValues?: {
    [key: string]: string
  }
}

export interface URL {
  fullpath: string
  params: string[]
  pathname: string
  search: string
  query: {
    [key: string]: string
  }
}
