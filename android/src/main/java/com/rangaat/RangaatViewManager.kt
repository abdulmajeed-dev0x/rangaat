package com.rangaat

import android.graphics.Color
import com.facebook.react.module.annotations.ReactModule
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.ViewManagerDelegate
import com.facebook.react.uimanager.annotations.ReactProp
import com.facebook.react.viewmanagers.RangaatViewManagerInterface
import com.facebook.react.viewmanagers.RangaatViewManagerDelegate

@ReactModule(name = RangaatViewManager.NAME)
class RangaatViewManager : SimpleViewManager<RangaatView>(),
  RangaatViewManagerInterface<RangaatView> {
  private val mDelegate: ViewManagerDelegate<RangaatView>

  init {
    mDelegate = RangaatViewManagerDelegate(this)
  }

  override fun getDelegate(): ViewManagerDelegate<RangaatView>? {
    return mDelegate
  }

  override fun getName(): String {
    return NAME
  }

  public override fun createViewInstance(context: ThemedReactContext): RangaatView {
    return RangaatView(context)
  }

  @ReactProp(name = "color")
  override fun setColor(view: RangaatView?, color: Int?) {
    view?.setBackgroundColor(color ?: Color.TRANSPARENT)
  }

  companion object {
    const val NAME = "RangaatView"
  }
}
